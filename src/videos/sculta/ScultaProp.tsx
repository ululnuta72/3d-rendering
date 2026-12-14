// ScultaProp.tsx — pilot: arch dam prop modeled with Sculta (declarative
// pipe language, see sculta-pilot/dam.sculta), exported to GLB, rendered
// here with Remotion + three.js. Camera push-in over 3 seconds.
import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const DamModel: React.FC = () => {
  const [scene, setScene] = useState<THREE.Group | null>(null);
  const [handle] = useState(() => delayRender("Loading Sculta dam GLB"));

  useEffect(() => {
    const loader = new GLTFLoader();
    loader.load(
      staticFile("sculta/dam.glb"),
      (gltf) => {
        gltf.scene.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = true;
          }
        });
        setScene(gltf.scene);
        continueRender(handle);
      },
      undefined,
      (err) => {
        console.error("GLB load failed", err);
        continueRender(handle);
      },
    );
  }, [handle]);

  if (!scene) {
    return null;
  }
  return <primitive object={scene} />;
};

const CameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { camera } = useThree();
  const t = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  camera.position.set(
    interpolate(t, [0, 1], [48, 20]),
    interpolate(t, [0, 1], [38, 18]),
    interpolate(t, [0, 1], [105, 58]),
  );
  camera.lookAt(
    0,
    interpolate(t, [0, 1], [7, 9]),
    interpolate(t, [0, 1], [-18, -22]),
  );
  return null;
};

export const ScultaProp: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "#a8d4f0" }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 42, near: 0.5, far: 600, position: [48, 38, 105] }}
        shadows
      >
        <fog attach="fog" args={["#a8d4f0", 170, 340]} />
        <hemisphereLight args={["#cfe8ff", "#5f7350", 0.95]} />
        <directionalLight
          position={[60, 90, 45]}
          intensity={1.7}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-70}
          shadow-camera-right={70}
          shadow-camera-top={70}
          shadow-camera-bottom={-70}
          shadow-camera-near={10}
          shadow-camera-far={260}
        />
        <CameraRig />
        <DamModel />
      </ThreeCanvas>
      <div
        style={{
          position: "absolute",
          bottom: 90,
          width: "100%",
          textAlign: "center",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 800,
          fontSize: 44,
          color: "white",
          textShadow: "0 3px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.35)",
        }}
      >
        Sculta prop → Remotion three.js
      </div>
    </AbsoluteFill>
  );
};
