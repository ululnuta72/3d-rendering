// ScultaReel.tsx — full reel with Sculta 3D sets + layered character.
// Per shot: three.js canvas rendering a GLB set (modeled in Sculta)
// with a moving camera, character PNG overlay, big-word karaoke.
// Special anims: ruler-crash (proof), shake (groaning tower),
// tip-1/tip-2 (rival crane tips over, cut mid-fall).
import { useEffect, useState } from "react";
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

/** Apply the shot's special animation to a cloned set scene. */
const applyAnim = (scene: THREE.Group, shot: TimedScultaShot, local: number, dur: number) => {
  const t = Math.min(Math.max(local / Math.max(dur - 1, 1), 0), 1);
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

const SetModel: React.FC<{ shot: TimedScultaShot; local: number; dur: number }> = ({
  shot,
  local,
  dur,
}) => {
  const [root, setRoot] = useState<THREE.Object3D | null>(null);
  const [handle] = useState(() => delayRender(`Loading set ${shot.set}`));

  useEffect(() => {
    let alive = true;
    loadSet(shot.set)
      .then((scene) => {
        if (!alive) return;
        const clone = scene.clone(true) as THREE.Group;
        setRoot(applyAnim(clone, shot, 0, dur));
        continueRender(handle);
      })
      .catch((err) => {
        console.error(`Set load failed: ${shot.set}`, err);
        continueRender(handle);
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shot.set]);

  // Re-apply anim each frame by rotating the prepared root.
  useEffect(() => {
    if (!root) return;
    const t = Math.min(Math.max(local / Math.max(dur - 1, 1), 0), 1);
    if (shot.anim === "tip-1") {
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

const ShotScene: React.FC<{ shot: TimedScultaShot }> = ({ shot }) => {
  const local = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const dur = shot.endFrame - shot.startFrame + 1;
  const line = SPEC.lines[shot.line];
  const words =
    line?.karaoke && line.karaoke.length > 0
      ? line.karaoke
      : estimateKaraoke(line?.text ?? "", shot.startFrame, shot.endFrame);
  const isProof = shot.set.startsWith("set-proof");
  const shadowBound = isProof ? 2.2 : 78;
  const bob = Math.sin(local * 0.32) * 7;
  const charHeight = shot.char?.includes("crew") ? 600 : 860;

  return (
    <AbsoluteFill style={{ backgroundColor: "#a8d4f0" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 42, near: 0.05, far: 700, position: shot.camera.from }}
        shadows
      >
        <fog attach="fog" args={["#a8d4f0", 190, 420]} />
        <hemisphereLight args={["#cfe8ff", "#6a7256", 0.95]} />
        <directionalLight
          position={[70, 110, 55]}
          intensity={1.75}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-shadowBound}
          shadow-camera-right={shadowBound}
          shadow-camera-top={shadowBound}
          shadow-camera-bottom={-shadowBound}
          shadow-camera-near={5}
          shadow-camera-far={340}
        />
        <CameraRig shot={shot} local={local} dur={dur} />
        <SetModel shot={shot} local={local} dur={dur} />
      </ThreeCanvas>
      {shot.char ? (
        <Img
          src={staticFile(`sculta/${shot.char}.png`)}
          style={{
            position: "absolute",
            bottom: 150 + bob,
            height: charHeight,
            ...(shot.charPos === "BR" ? { right: 18 } : { left: 18 }),
          }}
        />
      ) : null}
      <Vignette />
      <BigWordKaraoke words={words} frame={shot.startFrame + local} />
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
