// ScultaReel.tsx — full reel with Sculta 3D sets + layered character.
// Per shot: three.js canvas rendering a GLB set (modeled in Sculta)
// with a moving camera, character PNG overlay, big-word karaoke.
// Special anims: ruler-crash (proof), shake (groaning tower),
// tip-1/tip-2 (rival crane tips over, cut mid-fall).
import { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { BigWordKaraoke, Vignette } from "../auto/karaoke";
import type { KaraokeWord, TimedScultaShot } from "./types";
import { SPEC } from "./spec";

/* GLB cache: each set loads once per render worker. */
const glbCache = new Map<string, Promise<THREE.Group>>();
const loadSet = (name: string): Promise<THREE.Group> => {
  let p = glbCache.get(name);
  if (!p) {
    p = new Promise((resolve, reject) => {
      new GLTFLoader().load(
        staticFile(`sculta/${name}.glb`),
        (gltf) => {
          gltf.scene.traverse((obj) => {
            if ((obj as THREE.Mesh).isMesh) {
              obj.castShadow = true;
              obj.receiveShadow = true;
              // Smooth shading on round parts (flat export looks faceted).
              if (/wheel_|char_head|char_cap|dynamo|alternator|bulb|palm_trunk|_tank|core_ball|cloud|tree\d/.test(obj.name)) {
                const mesh = obj as THREE.Mesh;
                mesh.geometry = mesh.geometry.clone();
                mesh.geometry.computeVertexNormals();
              }
            }
          });
          resolve(gltf.scene);
        },
        undefined,
        reject,
      );
    });
    glbCache.set(name, p);
  }
  return p;
};

const estimateKaraoke = (text: string, startFrame: number, endFrame: number): KaraokeWord[] => {
  const words = text.split(" ").filter(Boolean);
  if (words.length === 0) return [];
  const dur = Math.max(endFrame - startFrame + 1, words.length);
  const per = dur / words.length;
  return words.map((word, i) => ({
    word,
    startFrame: Math.round(startFrame + i * per),
    endFrame: Math.round(startFrame + (i + 1) * per) - 1,
  }));
};

const lerp3 = (a: number[], b: number[], t: number): [number, number, number] => [
  interpolate(t, [0, 1], [a[0], b[0]]),
  interpolate(t, [0, 1], [a[1], b[1]]),
  interpolate(t, [0, 1], [a[2], b[2]]),
];

const CameraRig: React.FC<{ shot: TimedScultaShot; local: number; dur: number }> = ({
  shot,
  local,
  dur,
}) => {
  const { camera } = useThree();
  const t = interpolate(local, [0, Math.max(dur - 1, 1)], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pos = lerp3(shot.camera.from, shot.camera.to, t);
  const look = lerp3(shot.camera.lookFrom, shot.camera.lookTo, t);
  if (shot.anim === "shake") {
    pos[0] += Math.sin(local * 1.7) * 0.14;
    pos[1] += Math.cos(local * 2.3) * 0.11;
  }
  camera.position.set(pos[0], pos[1], pos[2]);
  camera.lookAt(look[0], look[1], look[2]);
  return null;
};

/** Tower-crane climbing anims (set-climb-close). Node prefixes:
 * top_* rises when jacked, newsec_* is the incoming mast section,
 * pin_* slide in, ram_piston scales. Heights in metres (three.js Y). */
const CLIMB_ANIMS = ["unbolt", "balance", "trolley", "jack", "gap", "slide", "pin", "release"];

type ClimbRefs = {
  top: THREE.Group;
  trolley: THREE.Group;
  newsec: THREE.Group;
  pins: { node: THREE.Object3D; baseX: number }[];
  piston: THREE.Object3D | null;
};

const prepareClimb = (scene: THREE.Group): ClimbRefs => {
  const top = new THREE.Group();
  const trolley = new THREE.Group();
  const newsec = new THREE.Group();
  const pins: ClimbRefs["pins"] = [];
  const found: THREE.Object3D[] = [];
  scene.traverse((obj) => {
    if (obj.name) found.push(obj);
  });
  for (const node of found) {
    if (node.name === "top_trolley" || node.name === "top_cable" || node.name.startsWith("top_load_")) {
      trolley.attach(node);
    } else if (node.name.startsWith("top_")) {
      top.attach(node);
    } else if (node.name.startsWith("newsec_")) {
      newsec.attach(node);
    } else if (node.name.startsWith("pin_")) {
      pins.push({ node, baseX: node.position.x });
    }
  }
  scene.add(top, trolley, newsec);
  return { top, trolley, newsec, pins, piston: scene.getObjectByName("ram_piston") ?? null };
};

const applyClimb = (refs: ClimbRefs, anim: string, t: number) => {
  const inOut = (x: number) => interpolate(x, [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  const easeOut = (x: number) => interpolate(x, [0, 1], [0, 1], { easing: Easing.out(Easing.cubic) });
  let topY = 0;
  let newY = 0;
  let newZ = 4.6;
  let pistonL = 2.5;
  let trolleyX = 0;
  let pinIn = 0;
  let sway = 0;
  if (anim === "unbolt") {
    topY = 0.4 * easeOut(t);
    pistonL = 2.5 + topY;
  } else if (anim === "balance") {
    topY = 0.4;
    pistonL = 2.9;
    sway = Math.sin(t * Math.PI * 2) * 0.006 * (1 - t);
  } else if (anim === "trolley") {
    topY = 0.4;
    pistonL = 2.9;
    trolleyX = -4.5 * inOut(t);
  } else if (anim === "jack") {
    const k = inOut(t);
    topY = 0.4 + 6 * k;
    newY = 6 * k;
    pistonL = 2.9 + 6 * k;
  } else if (anim === "gap") {
    topY = 6.4;
    newY = 6.4;
    pistonL = 8.9;
  } else if (anim === "slide") {
    topY = 6.4;
    newY = 6.4;
    pistonL = 8.9;
    newZ = 4.6 * (1 - inOut(t));
  } else if (anim === "pin") {
    const k = easeOut(t);
    topY = 6.4 - 0.4 * k;
    newY = 6.4 - 0.4 * k;
    newZ = 0;
    pistonL = 8.9 - 0.4 * k;
    pinIn = k;
  } else if (anim === "release") {
    topY = 6.0;
    newY = 6.0;
    newZ = 0;
    pinIn = 1;
    pistonL = 8.5 - 6 * inOut(t);
  }
  refs.top.position.y = topY;
  refs.top.rotation.z = sway;
  refs.trolley.position.set(trolleyX, topY, 0);
  refs.newsec.position.set(0, newY, newZ - 4.6);
  for (const p of refs.pins) {
    p.node.position.x = p.baseX - Math.sign(p.baseX) * 0.5 * pinIn;
  }
  if (refs.piston) {
    refs.piston.scale.y = pistonL / 2.5;
    refs.piston.position.y = 21.5 + pistonL / 2;
  }
};

/** TBM anims (set-tbm-close). cutter_* rotates around tunnel axis
 * (x=6, y=13), tbm_* advances +X, ringnew_* slides into place,
 * grout_* scales up. */
const TBM_ANIMS = ["spin", "shield", "pressure", "advance", "ring", "grout", "dig"];

type TbmRefs = { cutter: THREE.Group; tbm: THREE.Group; ringnew: THREE.Group; grout: THREE.Group };

const prepareTbm = (scene: THREE.Group): TbmRefs => {
  const cutter = new THREE.Group();
  cutter.position.set(6, 13, 0);
  const tbm = new THREE.Group();
  const ringnew = new THREE.Group();
  const grout = new THREE.Group();
  grout.position.set(-5.35, 13, 0);
  const found: THREE.Object3D[] = [];
  scene.traverse((obj) => {
    if (obj.name) found.push(obj);
  });
  for (const node of found) {
    if (node.name.startsWith("cutter_")) cutter.attach(node);
    else if (node.name.startsWith("tbm_")) tbm.attach(node);
    else if (node.name.startsWith("ringnew_")) ringnew.attach(node);
    else if (node.name.startsWith("grout_")) grout.attach(node);
  }
  scene.add(cutter, tbm, ringnew, grout);
  return { cutter, tbm, ringnew, grout };
};

const applyTbm = (refs: TbmRefs, anim: string, t: number) => {
  const inOut = (x: number) => interpolate(x, [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  let spin = 0;
  let adv = 0;
  let ringX = 0;
  let groutS = 1;
  if (anim === "spin") {
    spin = 2.4 * t;
    adv = 0.5 * t;
  } else if (anim === "shield" || anim === "pressure") {
    spin = 1.2 * t;
  } else if (anim === "advance") {
    spin = 2.0 * t;
    adv = 1.9 * inOut(t);
  } else if (anim === "ring") {
    spin = 0.4 * t;
    ringX = 1.9 * (1 - inOut(t));
    groutS = 0.3;
  } else if (anim === "grout") {
    groutS = 0.3 + 0.7 * inOut(t);
  } else if (anim === "dig") {
    spin = 3.2 * t;
    adv = 1.9 * t;
  }
  refs.cutter.rotation.x = spin;
  refs.cutter.position.x = 6 + adv;
  refs.tbm.position.x = adv;
  refs.ringnew.position.x = ringX;
  refs.grout.scale.set(1, groutS, groutS);
};

/** Stage-build anims (set-hydro): stage1..stage6 groups pop in
 * cumulatively; wheel_* spins (slow at stage1, fast after). */
const STAGE_CENTERS: Record<string, Record<number, [number, number, number]>> = {
  "set-hydro": {
    1: [4, 2.6, 6], 2: [-2, 3, 5], 3: [10, 4, 2.5],
    4: [12.5, 5.2, 0], 5: [8.6, 3, -1.8], 6: [10, 3, -4],
  },
  "set-rocks": {
    1: [-3, 0, 3], 2: [-3, 1, 3], 3: [17, 10, 0],
    4: [4, 7, 2], 5: [-3, 9, 1], 6: [-3, 14, 0],
  },
  "set-bridge": {
    1: [-13, 12, 0], 2: [13, 14, 0], 3: [0, 15.8, 0],
    4: [0, 11, 0], 5: [-8, 17, -2.6], 6: [14, 17, 2.6],
  },
};
const DEFAULT_STAGE_CENTERS = STAGE_CENTERS["set-hydro"];

type StageRefs = { stages: Map<number, THREE.Group>; wheel: THREE.Group };

const prepareStage = (scene: THREE.Group, setName = "set-hydro"): StageRefs => {
  const centers = STAGE_CENTERS[setName] ?? DEFAULT_STAGE_CENTERS;
  const stages = new Map<number, THREE.Group>();
  for (let n = 1; n <= 6; n++) {
    const g = new THREE.Group();
    g.position.set(...centers[n]);
    g.userData.baseY = centers[n][1];
    stages.set(n, g);
  }
  const wheel = new THREE.Group();
  wheel.position.set(4, 2.6, 6);
  const found: THREE.Object3D[] = [];
  scene.traverse((obj) => {
    if (obj.name) found.push(obj);
  });
  for (const node of found) {
    if (node.name.startsWith("wheel_")) wheel.attach(node);
    else {
      const m = node.name.match(/^stage(\d)_/);
      if (m) stages.get(Number(m[1]))?.attach(node);
    }
  }
  for (const g of stages.values()) scene.add(g);
  scene.add(wheel);
  return { stages, wheel };
};

const applyStage = (refs: StageRefs, stage: number, t: number, pop = true) => {
  for (const [n, g] of refs.stages) {
    g.visible = n <= stage;
    if (n === stage && pop) {
      const s = interpolate(t, [0, 0.22, 0.34, 0.48], [0.01, 1.14, 0.96, 1], { extrapolateRight: "clamp" });
      g.scale.setScalar(Math.max(s, 0.01));
      g.position.y = (g.userData.baseY ?? g.position.y) + interpolate(t, [0, 0.22], [0, 0], { easing: Easing.out(Easing.quad), extrapolateRight: "clamp" });
    } else {
      g.scale.setScalar(1);
      if (g.userData.baseY !== undefined) g.position.y = g.userData.baseY;
    }
  }
  refs.wheel.visible = stage >= 1;
  refs.wheel.rotation.z = -(stage <= 1 ? 0.6 : 5) * t;
};

/** Apply the shot's special animation to a cloned set scene. */
const applyAnim = (scene: THREE.Group, shot: TimedScultaShot, local: number, dur: number) => {
  const t = Math.min(Math.max(local / Math.max(dur - 1, 1), 0), 1);
  if (shot.anim && CLIMB_ANIMS.includes(shot.anim)) {
    const refs = prepareClimb(scene);
    scene.userData.climbRefs = refs;
    applyClimb(refs, shot.anim, t);
    return scene;
  }
  if (shot.anim && TBM_ANIMS.includes(shot.anim)) {
    const refs = prepareTbm(scene);
    scene.userData.tbmRefs = refs;
    applyTbm(refs, shot.anim, t);
    return scene;
  }
  if (shot.anim && /^stage\d[s]?$/.test(shot.anim)) {
    const refs = prepareStage(scene, shot.set);
    scene.userData.stageRefs = refs;
    applyStage(refs, Number(shot.anim.slice(5, 6)), t, !shot.anim.endsWith("s"));
    return scene;
  }
  if (shot.anim === "tip-1" || shot.anim === "tip-2") {
    // Rotate the whole crane around its base edge (x = 3.5) toward +X.
    const pivot = new THREE.Group();
    pivot.position.set(3.5, 0, 0);
    scene.position.set(-3.5, 0, 0);
    pivot.add(scene);
    pivot.rotation.z =
      shot.anim === "tip-1"
        ? interpolate(t, [0, 1], [0, -0.07], { easing: Easing.in(Easing.quad) })
        : interpolate(t, [0, 1], [-0.07, -0.62], { easing: Easing.in(Easing.cubic) });
    return pivot;
  }
  if (shot.anim === "ruler-crash") {
    // Ruler + coin rotate around the cup rim (pivot at ruler centre).
    const pivot = new THREE.Group();
    pivot.position.set(0, 1.049, 0);
    for (const name of ["ruler", "coin_end"]) {
      const node = scene.getObjectByName(name);
      if (node) {
        const world = new THREE.Vector3();
        node.getWorldPosition(world);
        scene.remove(node);
        node.position.copy(world).sub(pivot.position);
        pivot.add(node);
      }
    }
    scene.add(pivot);
    pivot.rotation.z = interpolate(t, [0, 0.5, 0.72, 0.88, 1], [0, -0.44, -0.34, -0.4, -0.38], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return scene;
  }
  return scene;
};


/** Ambient life: idle bob, waving arm, drifting clouds, swaying trees,
 * bobbing boat, driving car, pulsing arrows/sun. Base transforms are
 * captured once per clone; offsets are pure functions of global frame
 * so motion is continuous across shot cuts. */
const polishLife = (root: THREE.Object3D, frame: number) => {
  const t = frame / 30;
  root.traverse((obj) => {
    const name = obj.name;
    if (!name) return;
    if (obj.userData.basePos === undefined) {
      obj.userData.basePos = obj.position.clone();
      obj.userData.baseRotZ = obj.rotation.z;
      obj.userData.baseScale = obj.scale.x;
    }
    const base = obj.userData.basePos as THREE.Vector3;
    if (name.startsWith("char_")) {
      obj.position.y = base.y + Math.sin(t * 2.2) * 0.09;
      if (name === "char_armR") obj.rotation.z = obj.userData.baseRotZ + 0;
      if (name === "char_head" || name === "char_hat" || name === "char_hatbrim")
        obj.rotation.z = obj.userData.baseRotZ + Math.sin(t * 1.7) * 0.07;
    } else if (name.startsWith("cloud")) {
      obj.position.x = base.x + Math.sin(t * 0.11 + base.x) * 2.4;
    } else if (/^tree\d/.test(name)) {
      obj.rotation.z = obj.userData.baseRotZ + Math.sin(t * 1.3 + base.x) * 0.035;
    } else if (name.startsWith("stage6_boat") || name === "stage6_mast") {
      obj.position.y = base.y + Math.sin(t * 1.6) * 0.22;
      obj.rotation.z = obj.userData.baseRotZ + Math.sin(t * 1.6 + 0.6) * 0.03;
      obj.position.x = base.x + Math.sin(t * 0.22) * 3.2;
    } else if (name.startsWith("stage5_car")) {
      const drive = ((t * 2.6) % 26) - 13;
      obj.position.x = base.x + drive;
      if (name.includes("wheel")) obj.rotation.z = obj.userData.baseRotZ - t * 2.7;
    } else if (name.startsWith("stage6_car")) {
      const drive = 13 - ((t * 2.2 + 9) % 26);
      obj.position.x = base.x + drive - 13;
      if (name.includes("wheel")) obj.rotation.z = obj.userData.baseRotZ + t * 2.3;
    } else if (name.startsWith("stage5_flow") || name.startsWith("stage5_cool")) {
      const up = name.startsWith("stage5_flow");
      obj.position.y = base.y + (up ? 1 : -1) * ((t * 1.8 + Math.abs(base.x)) % 1.6);
      const s = obj.userData.baseScale * (0.88 + Math.sin(t * 5 + base.x) * 0.16);
      obj.scale.setScalar(s);
    } else if (name.startsWith("stage3_flow")) {
      const dir = base.x < 0 ? 1 : -1;
      obj.position.x = base.x + dir * ((t * 2.4 + Math.abs(base.x)) % 2.2);
      const s = obj.userData.baseScale * (0.85 + Math.sin(t * 5 + base.x) * 0.18);
      obj.scale.setScalar(s);
    } else if (name.startsWith("stage3_arrow")) {
      const dir = base.x < 0 ? 1 : -1;
      obj.position.x = base.x + dir * (0.55 + Math.sin(t * 3.2) * 0.55);
    } else if (name === "sun") {
      const s = obj.userData.baseScale * (1 + Math.sin(t * 1.9) * 0.045);
      obj.scale.setScalar(s);
    }
  });
};

/** Gradient sky dome (deep blue zenith to warm horizon). */
const SkyDome: React.FC = () => {
  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color("#2f7fe0") },
        mid: { value: new THREE.Color("#7ec8f7") },
        bot: { value: new THREE.Color("#ffe9c4") },
      },
      vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader:
        "varying vec3 vP; uniform vec3 top; uniform vec3 mid; uniform vec3 bot;" +
        "void main(){ float h = normalize(vP).y;" +
        " vec3 c = h > 0.12 ? mix(mid, top, smoothstep(0.12, 0.65, h)) : mix(bot, mid, smoothstep(-0.08, 0.12, h));" +
        " gl_FragColor = vec4(c, 1.0); }",
    });
  }, []);
  return (
    <mesh material={mat} renderOrder={-10}>
      <sphereGeometry args={[320, 24, 16]} />
    </mesh>
  );
};

const SetModel: React.FC<{
  shot: TimedScultaShot;
  local: number;
  dur: number;
  onReady: () => void;
}> = ({ shot, local, dur, onReady }) => {
  const [root, setRoot] = useState<THREE.Object3D | null>(null);

  useEffect(() => {
    let alive = true;
    loadSet(shot.set)
      .then((scene) => {
        if (!alive) return;
        const clone = scene.clone(true) as THREE.Group;
        setRoot(applyAnim(clone, shot, 0, dur));
      })
      .catch((err) => {
        console.error(`Set load failed: ${shot.set}`, err);
        onReady();
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shot.set]);

  useEffect(() => {
    if (root) onReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root]);

  // Re-apply anim each frame by rotating the prepared root.
  useEffect(() => {
    if (!root) return;
    polishLife(root, shot.startFrame + local);
    const t = Math.min(Math.max(local / Math.max(dur - 1, 1), 0), 1);
    if (shot.anim && CLIMB_ANIMS.includes(shot.anim)) {
      const refs = root.userData.climbRefs as ClimbRefs | undefined;
      if (refs) applyClimb(refs, shot.anim, t);
    } else if (shot.anim && TBM_ANIMS.includes(shot.anim)) {
      const refs = root.userData.tbmRefs as TbmRefs | undefined;
      if (refs) applyTbm(refs, shot.anim, t);
    } else if (shot.anim && /^stage\d[s]?$/.test(shot.anim)) {
      const refs = root.userData.stageRefs as StageRefs | undefined;
      if (refs) applyStage(refs, Number(shot.anim.slice(5, 6)), t, !shot.anim.endsWith("s"));
    } else if (shot.anim === "tip-1") {
      root.rotation.z = interpolate(t, [0, 1], [0, -0.07], { easing: Easing.in(Easing.quad) });
    } else if (shot.anim === "tip-2") {
      root.rotation.z = interpolate(t, [0, 1], [-0.07, -0.62], {
        easing: Easing.in(Easing.cubic),
      });
    } else if (shot.anim === "ruler-crash") {
      const pivot = root.children.find(
        (c) => c.type === "Group" && Math.abs(c.position.y - 1.049) < 0.001,
      );
      if (pivot) {
        pivot.rotation.z = interpolate(t, [0, 0.5, 0.72, 0.88, 1], [0, -0.44, -0.34, -0.4, -0.38], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }
  }, [root, local, dur, shot.anim]);

  if (!root) return null;
  return <primitive object={root} />;
};

/** Releases the render hold only after the set is in the scene AND
 * the WebGL canvas has actually drawn it. Without the forced redraw,
 * the first frame of each render chunk captured an empty canvas
 * (1 blank-sky frame every 120 frames). */
const CanvasGate: React.FC<{ ready: boolean; handle: number }> = ({ ready, handle }) => {
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    if (!ready) return;
    advance(performance.now());
    const raf = requestAnimationFrame(() => {
      advance(performance.now());
      continueRender(handle);
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  return null;
};

/** Prompters-style pop-in label plate naming the concept. */
const LabelPlate: React.FC<{ text: string; local: number }> = ({ text, local }) => {
  const scale = interpolate(local, [0, 7, 11], [0.01, 1.15, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            backgroundColor: "#ffffff",
            color: "#141414",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 800,
            fontSize: text.length > 18 ? 50 : 62,
            padding: "12px 40px",
            borderRadius: 999,
            border: "5px solid #141414",
            textAlign: "center",
            maxWidth: 920,
            boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
          }}
        >
          {text}
        </div>
        <div style={{ width: 6, height: 56, backgroundColor: "#ffffff", borderLeft: "3px solid #141414", borderRight: "3px solid #141414" }} />
        <div style={{ width: 26, height: 26, borderRadius: 999, backgroundColor: "#ffd21f", border: "5px solid #141414", marginTop: -6 }} />
      </div>
    </div>
  );
};

/** Phrase karaoke: 3 words at a time, current word highlighted. */
const PhraseKaraoke: React.FC<{ words: KaraokeWord[]; frame: number }> = ({ words, frame }) => {
  if (words.length === 0) return null;
  const idx = Math.max(0, words.findIndex((w) => frame <= w.endFrame));
  const groupStart = Math.floor((idx === -1 ? words.length - 1 : idx) / 3) * 3;
  const group = words.slice(groupStart, groupStart + 3);
  return (
    <div
      style={{
        position: "absolute",
        top: 1330,
        left: 40,
        right: 40,
        display: "flex",
        justifyContent: "center",
        gap: 14,
        flexWrap: "wrap",
      }}
    >
      {group.map((w, i) => {
        const active = frame >= w.startFrame && frame <= w.endFrame;
        return (
          <span
            key={i}
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: 76,
              lineHeight: 1.15,
              color: active ? "#141414" : "#ffffff",
              backgroundColor: active ? "#ffd21f" : "transparent",
              borderRadius: 14,
              padding: "2px 14px",
              textShadow: active ? "none" : "3px 3px 0 #141414, -3px 3px 0 #141414, 3px -3px 0 #141414, -3px -3px 0 #141414",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

const ShotScene: React.FC<{ shot: TimedScultaShot }> = ({ shot }) => {
  const local = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [handle] = useState(() => delayRender(`Loading set ${shot.set}`));
  const [ready, setReady] = useState(false);
  const dur = shot.endFrame - shot.startFrame + 1;
  const line = SPEC.lines[shot.line];
  const words =
    line?.karaoke && line.karaoke.length > 0
      ? line.karaoke
      : estimateKaraoke(line?.text ?? "", shot.startFrame, shot.endFrame);
  const isProof = shot.set.startsWith("set-proof");
  const shadowBound = isProof ? 2.2 : 78;
  const bob = Math.sin(local * 0.32) * 7;
  const charHeight = (shot.char?.includes("crew") ? 600 : 860) * (shot.charScale ?? 1);
  const ct = dur > 1 ? local / (dur - 1) : 0;
  let charTransform: string | undefined;
  let charCentered = false;
  if (shot.charAnim) {
    charCentered = true;
    const wob = Math.sin(local * 0.45) * 6;
    if (shot.charAnim === "stand") {
      charTransform = `translateY(${bob}px)`;
    } else if (shot.charAnim === "fall") {
      charTransform = `translateY(${-560 + 1120 * ct * ct}px) rotate(${wob}deg)`;
    } else if (shot.charAnim === "fall-fast") {
      charTransform = `translateY(${-700 + 1400 * ct}px) rotate(${wob * 0.5}deg)`;
    } else if (shot.charAnim === "float") {
      charTransform = `translateY(${Math.sin(local * 0.12) * 26}px) rotate(${Math.sin(local * 0.09) * 14}deg)`;
    } else if (shot.charAnim === "rise") {
      charTransform = `translateY(${560 - 1010 * (1 - (1 - ct) * (1 - ct))}px) rotate(${180 + wob}deg)`;
    } else if (shot.charAnim === "sink-back") {
      const y = ct < 0.55 ? -450 + 130 * (ct / 0.55) : -320 + 780 * Math.pow((ct - 0.55) / 0.45, 2);
      charTransform = `translateY(${y}px) rotate(${180 - 180 * Math.max(0, (ct - 0.55) / 0.45) + wob}deg)`;
    } else if (shot.charAnim === "pendulum") {
      charTransform = `translateY(${Math.sin(ct * Math.PI * 2 - Math.PI / 2) * 430}px) rotate(${Math.sin(ct * Math.PI * 2) * 20}deg)`;
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#7ec8f7" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 42, near: 0.05, far: 700, position: shot.camera.from }}
        shadows
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.18;
        }}
      >
        <fog attach="fog" args={["#a8d8f5", 280, 560]} />
        <SkyDome />
        <hemisphereLight args={["#eaf6ff", "#8a9a68", 1.35]} />
        <directionalLight position={[-60, 40, -70]} intensity={0.55} color="#ffe3b3" />
        <directionalLight
          position={[70, 110, 55]}
          intensity={2.3}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-shadowBound}
          shadow-camera-right={shadowBound}
          shadow-camera-top={shadowBound}
          shadow-camera-bottom={-shadowBound}
          shadow-camera-near={5}
          shadow-bias={-0.0004}
          shadow-normalBias={0.6}
          shadow-camera-far={340}
        />
        <CameraRig shot={shot} local={local} dur={dur} />
        <SetModel shot={shot} local={local} dur={dur} onReady={() => setReady(true)} />
        <CanvasGate ready={ready} handle={handle} />
      </ThreeCanvas>
      {shot.char ? (
        <Img
          src={staticFile(`sculta/${shot.char}.png`)}
          style={
            charCentered
              ? {
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  height: charHeight,
                  transform: `translate(-50%, -50%) ${charTransform ?? ""}`,
                }
              : {
                  position: "absolute",
                  bottom: 150 + bob,
                  height: charHeight,
                  ...(shot.charPos === "BR" ? { right: 18 } : { left: 18 }),
                }
          }
        />
      ) : null}
      <Vignette />
      {shot.label ? <LabelPlate text={shot.label} local={local} /> : null}
      {shot.sub === "phrase" ? (
        <PhraseKaraoke words={words} frame={shot.startFrame + local} />
      ) : (
        <BigWordKaraoke words={words} frame={shot.startFrame + local} fontSize={84} top={1360} />
      )}
    </AbsoluteFill>
  );
};

export const ScultaReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#a8d4f0" }}>
      {SPEC.shots.map((shot) => (
        <Sequence
          key={shot.line}
          from={shot.startFrame}
          durationInFrames={shot.endFrame - shot.startFrame + 1}
        >
          <ShotScene shot={shot} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
