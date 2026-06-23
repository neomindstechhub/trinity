import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { PILLARS } from "@/lib/trinity";

function TrinityCore() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.15;
    ref.current.rotation.x += dt * 0.05;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshPhysicalMaterial
          color="#0E141B"
          metalness={1}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.1}
          reflectivity={1}
          envMapIntensity={1.4}
        />
      </mesh>
      <mesh scale={1.02}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color="#D6DEE8" wireframe transparent opacity={0.08} />
      </mesh>
    </Float>
  );
}

function Ring({ radius, color, tilt, speed }: { radius: number; color: string; tilt: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.006, 16, 200]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function Orbiter({ radius, color, speed, offset }: { radius: number; color: string; speed: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * radius * 0.18, Math.sin(t) * radius);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function Scene() {
  const ringTilts: [number, number, number][] = useMemo(
    () => [
      [Math.PI / 2.6, 0, 0],
      [Math.PI / 1.9, Math.PI / 4, 0],
      [Math.PI / 2.2, -Math.PI / 4, 0],
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={["#040608"]} />
      <fog attach="fog" args={["#040608", 6, 14]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 4, 5]} intensity={1.4} color="#F5F7FA" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#4285F4" />
      <pointLight position={[0, 0, 0]} intensity={1.2} color="#D6DEE8" distance={6} />

      <TrinityCore />

      {PILLARS.map((p, i) => (
        <group key={p.tool}>
          <Ring radius={2 + i * 0.35} color={p.color} tilt={ringTilts[i]} speed={0.15 + i * 0.05} />
          <Orbiter radius={2 + i * 0.35} color={p.color} speed={0.4 + i * 0.08} offset={i * 2.1} />
        </group>
      ))}

      <Sparkles count={60} scale={[8, 6, 8]} size={1.6} speed={0.25} color="#D6DEE8" opacity={0.6} />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.7} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
        <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.2} darkness={0.85} />
      </EffectComposer>
    </>
  );
}

export function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0.3, 5.2], fov: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene />
    </Canvas>
  );
}
