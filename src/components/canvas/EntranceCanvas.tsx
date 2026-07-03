"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function OrbitalRing({
  radius, tube, speed, axis, color, opacity, segments = 128
}: {
  radius: number; tube: number; speed: number;
  axis: "x" | "y" | "z"; color: string; opacity: number; segments?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.TorusGeometry(radius, tube, 8, segments), [radius, tube, segments]);
  useFrame((_, d) => { if (ref.current) ref.current.rotation[axis] += d * speed; });
  return (
    <mesh ref={ref} geometry={geo}>
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  );
}

function CoreSphere({ color, pointer }: { color: string; pointer: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const wire = useMemo(() => new THREE.WireframeGeometry(geo), [geo]);

  useFrame((s, d) => {
    if (!group.current) return;
    group.current.rotation.y += d * 0.07;
    const tx = -pointer.y * 0.2;
    const tz = pointer.x * 0.15;
    group.current.rotation.x += (tx - group.current.rotation.x) * 0.035;
    group.current.rotation.z += (tz - group.current.rotation.z) * 0.035;

    if (innerRef.current) {
      const pulse = 1 + Math.sin(s.clock.elapsedTime * 0.7) * 0.03;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={group}>
      <lineSegments geometry={wire}>
        <lineBasicMaterial color={color} transparent opacity={0.5} toneMapped={false} />
      </lineSegments>
      <mesh ref={innerRef} geometry={geo}>
        <meshBasicMaterial color={color} transparent opacity={0.04} toneMapped={false} />
      </mesh>
    </group>
  );
}

// Particle positions generated once at module level — stable across renders
const PARTICLE_COUNT = 180;
const particlePositions = (() => {
  const arr = new Float32Array(PARTICLE_COUNT * 3);
  // Use a simple deterministic pseudo-random sequence to satisfy lint rules
  // while still looking random. Replace with actual seeded RNG if needed.
  let seed = 42;
  const rand = () => { seed = (seed * 16807 + 0) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const r = 2.5 + rand() * 2.5;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
})();

function FloatingParticles({ color }: { color: string }) {
  const ref = useRef<THREE.Points>(null);

  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.elapsedTime * 0.025;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute args={[particlePositions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.022} transparent opacity={0.55} toneMapped={false} />
    </points>
  );
}

function Scene({ pointer }: { pointer: { x: number; y: number } }) {
  const { camera } = useThree();
  useEffect(() => { camera.position.set(0, 0, 6.5); }, [camera]);

  return (
    <>
      <ambientLight intensity={0.06} />
      <pointLight color="#4080ff" intensity={4} distance={12} position={[0, 0, -3]} />
      <pointLight color="#4080ff" intensity={1.5} distance={8} position={[2, 1, 2]} />
      <pointLight color="#7c4dff" intensity={1} distance={8} position={[-2, -1, 2]} />

      <CoreSphere color="#4080ff" pointer={pointer} />
      <OrbitalRing radius={2.2} tube={0.007} speed={0.06}  axis="x" color="#4080ff" opacity={0.6} />
      <OrbitalRing radius={1.8} tube={0.005} speed={-0.09} axis="y" color="#4080ff" opacity={0.4} />
      <OrbitalRing radius={2.6} tube={0.004} speed={0.04}  axis="z" color="#7c4dff" opacity={0.25} />
      <OrbitalRing radius={3.0} tube={0.003} speed={-0.03} axis="x" color="#4080ff" opacity={0.15} segments={64} />
      <FloatingParticles color="#4080ff" />
    </>
  );
}

export default function EntranceCanvas({ className = "" }: { className?: string }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const fn = (e: PointerEvent) => setPointer({
      x: (e.clientX / window.innerWidth)  * 2 - 1,
      y: (e.clientY / window.innerHeight) * 2 - 1,
    });
    window.addEventListener("pointermove", fn);
    return () => window.removeEventListener("pointermove", fn);
  }, []);

  return (
    <div className={className} aria-hidden="true">
      <Canvas dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
        <Scene pointer={pointer} />
      </Canvas>
    </div>
  );
}
