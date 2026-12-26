"use client";

import { RoundedBox } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";
import { clipperBlade, comb, loft, scissorBlade } from "./geometry";

function Steel({ dark = false }: { dark?: boolean }) {
  return (
    <meshStandardMaterial
      color={dark ? "#8d898b" : "#dedbdc"}
      metalness={1}
      roughness={dark ? 0.34 : 0.2}
      side={THREE.DoubleSide}
    />
  );
}

function ScissorHalf({ tang = false }: { tang?: boolean }) {
  const blade = useMemo(scissorBlade, []);
  const rest = useMemo(
    () =>
      new THREE.TubeGeometry(
        new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(-0.62, -2.88, 0),
          new THREE.Vector3(-0.72, -3.2, 0),
          new THREE.Vector3(-1.02, -3.3, 0),
        ),
        24,
        0.09,
        16,
      ),
    [],
  );

  return (
    <>
      <mesh geometry={blade}>
        <Steel />
      </mesh>
      <mesh position={[-0.42, -2.28, 0]} rotation-z={-0.12} scale={[1, 1.28, 1]}>
        <torusGeometry args={[0.46, 0.125, 24, 72]} />
        <Steel />
      </mesh>
      {tang && (
        <>
          <mesh geometry={rest}>
            <Steel />
          </mesh>
          <mesh position={[-1.02, -3.3, 0]}>
            <sphereGeometry args={[0.12, 24, 16]} />
            <Steel />
          </mesh>
        </>
      )}
    </>
  );
}

// Sudut buka bilah diatur dari ToolScene lewat nama "kiri" dan "kanan".
export function Scissors() {
  return (
    <group position-y={-0.1}>
      <group name="kanan" position-z={0.075} rotation-z={-0.24}>
        <ScissorHalf />
      </group>
      <group name="kiri" position-z={-0.075} rotation-z={0.24}>
        <group rotation-y={Math.PI}>
          <ScissorHalf tang />
        </group>
      </group>
      <mesh position-z={0.17} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.13, 0.15, 0.09, 40]} />
        <Steel dark />
      </mesh>
      <mesh position-z={0.218} rotation-z={0.6}>
        <boxGeometry args={[0.2, 0.03, 0.012]} />
        <meshStandardMaterial color="#1a1617" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function Comb() {
  const geometry = useMemo(comb, []);
  return (
    <mesh geometry={geometry} rotation-z={-Math.PI / 2}>
      <Steel />
    </mesh>
  );
}

export function Clipper() {
  const { body, plate, cord, fixed, moving } = useMemo(
    () => ({
      body: loft([
        [-2.55, 0.02, 0.02, 0],
        [-2.52, 0.4, 0.3, 0],
        [-2.3, 0.62, 0.46, 0],
        [-1.4, 0.7, 0.52, 0.02],
        [-0.3, 0.62, 0.47, 0],
        [0.7, 0.7, 0.46, -0.03],
        [1.4, 0.8, 0.38, -0.06],
        [1.62, 0.78, 0.3, -0.08],
        [1.68, 0.02, 0.02, -0.08],
      ]),
      plate: loft([
        [0.42, 0.02, 0.02, 0.2],
        [0.46, 0.46, 0.16, 0.24],
        [0.9, 0.62, 0.17, 0.24],
        [1.45, 0.72, 0.17, 0.17],
        [1.6, 0.7, 0.14, 0.12],
        [1.63, 0.02, 0.02, 0.12],
      ]),
      cord: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, -2.5, 0),
          new THREE.Vector3(0, -3.1, 0),
          new THREE.Vector3(0.2, -3.6, -0.1),
          new THREE.Vector3(0.85, -3.85, -0.3),
          new THREE.Vector3(1.6, -3.5, -0.6),
        ]),
        64,
        0.075,
        16,
      ),
      fixed: clipperBlade(1.62, 0.5, 26),
      moving: clipperBlade(1.36, 0.42, 22),
    }),
    [],
  );

  return (
    <group position-y={0.35}>
      <mesh geometry={body}>
        <meshPhysicalMaterial
          color="#171213"
          metalness={0.35}
          roughness={0.32}
          clearcoat={1}
          clearcoatRoughness={0.12}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh geometry={plate}>
        <Steel />
      </mesh>

      <group position={[0, 1.5, 0.12]} rotation-x={-0.16}>
        <mesh geometry={fixed} position-z={0.12}>
          <Steel />
        </mesh>
        <mesh geometry={moving} position={[0.05, 0.03, 0.02]}>
          <Steel dark />
        </mesh>
        {[-0.38, 0.38].map((x) => (
          <mesh key={x} position={[x, 0.2, 0.17]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.085, 0.085, 0.05, 28]} />
            <Steel dark />
          </mesh>
        ))}
      </group>

      {/* Tuas pengatur panjang potongan */}
      <group position={[0.76, 0.95, 0.02]} rotation-z={-0.16}>
        <mesh rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.14, 0.14, 0.16, 28]} />
          <Steel dark />
        </mesh>
        <RoundedBox args={[0.09, 1.05, 0.17]} radius={0.04} position={[0.08, -0.48, 0]}>
          <Steel />
        </RoundedBox>
        <mesh position={[0.12, -0.98, 0]}>
          <sphereGeometry args={[0.13, 24, 20]} />
          <Steel />
        </mesh>
      </group>

      {/* Sakelar geser */}
      <RoundedBox args={[0.36, 0.95, 0.08]} radius={0.04} position={[0, -0.55, 0.47]}>
        <meshStandardMaterial color="#a01f40" metalness={0.5} roughness={0.35} />
      </RoundedBox>
      <RoundedBox args={[0.27, 0.38, 0.14]} radius={0.05} position={[0, -0.36, 0.53]}>
        <Steel />
      </RoundedBox>
      {[-0.1, 0, 0.1].map((y) => (
        <mesh key={y} position={[0, -0.36 + y, 0.605]}>
          <boxGeometry args={[0.2, 0.028, 0.02]} />
          <Steel dark />
        </mesh>
      ))}

      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position-y={-2.56 - i * 0.12} rotation-x={Math.PI / 2}>
          <torusGeometry args={[0.13 - i * 0.012, 0.055, 14, 32]} />
          <meshStandardMaterial color="#2a2425" roughness={0.55} />
        </mesh>
      ))}
      <mesh geometry={cord}>
        <meshStandardMaterial color="#2a2425" roughness={0.5} />
      </mesh>
    </group>
  );
}
