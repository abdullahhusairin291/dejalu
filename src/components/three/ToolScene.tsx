"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useEffect, useRef } from "react";
import * as THREE from "three";
import { Clipper, Comb, Scissors } from "./Tools";

// stop: posisi korsel tanpa batas. 0, 1, 2 adalah alat pertama sampai ketiga, 3 kembali ke pertama.
export type ToolMotion = {
  stop: number;
  pointerX: number;
  pointerY: number;
  invalidate: () => void;
};

type Props = {
  motion: RefObject<ToolMotion>;
  frame: RefObject<HTMLElement | null>;
  onReady: () => void;
};

const poses = [
  { rotation: [0.08, -0.42, -0.12], tool: <Scissors /> },
  { rotation: [0.05, -0.55, -0.2], tool: <Comb /> },
  { rotation: [0.1, -0.5, -0.2], tool: <Clipper /> },
] as const;

const OBJECT_HEIGHT = 6.6;
const RADIUS = 3.4;

function Carousel({ motion, frame, onReady }: Props) {
  const root = useRef<THREE.Group>(null);
  const items = useRef<(THREE.Group | null)[]>([]);
  const current = useRef({ stop: 0, x: 0, y: 0 });
  const ready = useRef(false);
  const { size, viewport, invalidate } = useThree();

  useEffect(() => {
    motion.current.invalidate = () => invalidate();
    current.current.stop = motion.current.stop;
    invalidate();
  }, [invalidate, motion]);

  // Menempatkan korsel di tengah panggung HTML. Ukuran offset dipakai karena tidak
  // terpengaruh transform saat petak bento sedang membuka.
  useEffect(() => {
    const stage = frame.current;
    if (!stage || !root.current) return;
    const unit = viewport.width / size.width;
    const x = stage.offsetLeft + stage.offsetWidth / 2 - size.width / 2;
    const y = stage.offsetTop + stage.offsetHeight / 2 - size.height / 2;
    const fit = Math.min(stage.offsetHeight * 0.94, stage.offsetWidth * 1.2);
    root.current.position.set(x * unit, -y * unit, 0);
    root.current.scale.setScalar((fit * unit) / OBJECT_HEIGHT);
    invalidate();
  }, [frame, invalidate, size, viewport]);

  useFrame((_, delta) => {
    const now = current.current;
    const target = motion.current;
    const dt = Math.min(delta, 1 / 30);
    now.stop = THREE.MathUtils.damp(now.stop, target.stop, 6, dt);
    now.x = THREE.MathUtils.damp(now.x, target.pointerX, 5, dt);
    now.y = THREE.MathUtils.damp(now.y, target.pointerY, 5, dt);

    items.current.forEach((item, i) => {
      if (!item) return;
      const away = i - now.stop;
      const angle = (away * Math.PI * 2) / poses.length;
      const front = (Math.cos(angle) + 1) / 2;
      item.position.set(Math.sin(angle) * RADIUS, 0, (Math.cos(angle) - 1) * RADIUS);
      item.rotation.set(now.y * 0.25, away * Math.PI * 2 + now.x * 0.45, 0);
      item.scale.setScalar(THREE.MathUtils.lerp(0.35, 1, front ** 1.5));
    });

    // Bilah gunting membuka hanya saat berada di depan.
    const lap = THREE.MathUtils.euclideanModulo(now.stop, poses.length);
    const away = Math.min(lap, poses.length - lap);
    const open = THREE.MathUtils.lerp(0.27, 0.07, Math.min(away * 2.5, 1));
    const scissors = items.current[0];
    scissors?.getObjectByName("kanan")?.rotation.set(0, 0, -open);
    scissors?.getObjectByName("kiri")?.rotation.set(0, 0, open);

    const moving =
      Math.abs(now.stop - target.stop) +
      Math.abs(now.x - target.pointerX) +
      Math.abs(now.y - target.pointerY);
    if (moving > 0.001) invalidate();

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <group ref={root}>
      {poses.map((pose, i) => (
        <group
          key={i}
          ref={(node) => {
            items.current[i] = node;
          }}
        >
          <group rotation={[...pose.rotation]}>{pose.tool}</group>
        </group>
      ))}
    </group>
  );
}

export default function ToolScene(props: Props) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 1.5]}
      resize={{ offsetSize: true }}
      camera={{ fov: 28, position: [0, 0, 20], near: 1, far: 60 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <fog attach="fog" args={["#0b090a", 20, 29]} />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#141011"]} />
        <Lightformer intensity={5} position={[0, 5, 4]} scale={[9, 1.4, 1]} />
        <Lightformer intensity={3.5} position={[-6, 1, 3]} rotation-y={Math.PI / 2} scale={[5, 7, 1]} />
        <Lightformer intensity={2.6} position={[5, -1, 5]} rotation-y={-Math.PI / 3} scale={[1.2, 8, 1]} />
        <Lightformer intensity={1.4} position={[0, 0, 9]} scale={[4, 6, 1]} />
        <Lightformer intensity={3} color="#c22a50" position={[4, -5, 1]} rotation-x={Math.PI / 2} scale={[9, 4, 1]} />
      </Environment>
      <Carousel {...props} />
    </Canvas>
  );
}
