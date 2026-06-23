import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, Sparkles, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { PILLARS, LOGOS } from "@/lib/trinity";

function TrinityCore() {
  const ref = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.18;
      ref.current.rotation.x += dt * 0.06;
    }
    if (glowRef.current) {
      const s = 1 + Math.sin(clock.getElapsedTime() * 1.4) * 0.04;
      glowRef.current.scale.set(s, s, s);
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.5}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshPhysicalMaterial
          color="#0B1118"
          metalness={1}
          roughness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={1}
          envMapIntensity={1.8}
        />
      </mesh>
      <mesh scale={1.015}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color="#D6DEE8" wireframe transparent opacity={0.06} />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.035} />
      </mesh>
    </Float>
  );
}

function Ring({ radius, color, tilt }: { radius: number; color: string; tilt: [number, number, number] }) {
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 16, 220]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} toneMapped={false} />
      </mesh>
      <mesh>
        <torusGeometry args={[radius, 0.018, 16, 220]} />
        <meshBasicMaterial color={color} transparent opacity={0.08} toneMapped={false} />
      </mesh>
    </group>
  );
}

function LogoOrbit({
  radius,
  color,
  speed,
  offset,
  tilt,
  logoUrl,
}: {
  radius: number;
  color: string;
  speed: number;
  offset: number;
  tilt: [number, number, number];
  logoUrl: string;
}) {
  const groupRef = useRef<THREE.Group>(null!);
  const billboardRef = useRef<THREE.Group>(null!);
  const haloRef = useRef<THREE.Mesh>(null!);
  const texture = useTexture(logoUrl);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime() * speed + offset;
    if (groupRef.current) {
      groupRef.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    }
    if (billboardRef.current) {
      billboardRef.current.lookAt(camera.position);
    }
    if (haloRef.current) {
      const m = haloRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = 0.35 + Math.sin(clock.getElapsedTime() * 2 + offset) * 0.15;
    }
  });

  return (
    <group rotation={tilt}>
      <group ref={groupRef}>
        <group ref={billboardRef}>
          {/* soft halo */}
          <mesh ref={haloRef}>
            <circleGeometry args={[0.22, 48]} />
            <meshBasicMaterial color={color} transparent opacity={0.4} toneMapped={false} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
          {/* logo plate */}
          <mesh position={[0, 0, 0.001]}>
            <planeGeometry args={[0.28, 0.28]} />
            <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Scene() {
  // three orbits — large enough to FRAME the title, not cross through it
  const orbits = useMemo(
    () => [
      { tilt: [Math.PI / 2.15, 0, 0] as [number, number, number], radius: 3.2 },
      { tilt: [Math.PI / 2.4, 0, Math.PI / 5] as [number, number, number], radius: 3.9 },
      { tilt: [Math.PI / 2.7, 0, -Math.PI / 5] as [number, number, number], radius: 4.6 },
    ],
    [],
  );

  // Map by tool: OpenClaw red, Claude orange, Gemini blue
  const trio = [
    { logo: LOGOS.openclaw, color: "#FF4D4D", speed: 0.55 },
    { logo: LOGOS.claude, color: "#D97757", speed: 0.45 },
    { logo: LOGOS.gemini, color: "#4285F4", speed: 0.38 },
  ];

  return (
    <>
      <color attach="background" args={["#040608"]} />
      <fog attach="fog" args={["#040608", 6, 14]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 4, 5]} intensity={1.4} color="#F5F7FA" />
      <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#4285F4" />
      <pointLight position={[0, 0, 0]} intensity={1.4} color="#D6DEE8" distance={6} />

      <TrinityCore />

      {orbits.map((o, i) => (
        <group key={i}>
          <Ring radius={o.radius} color={trio[i].color} tilt={o.tilt} />
          <LogoOrbit
            radius={o.radius}
            color={trio[i].color}
            speed={trio[i].speed}
            offset={i * ((Math.PI * 2) / 3)}
            tilt={o.tilt}
            logoUrl={trio[i].logo}
          />
        </group>
      ))}

      <Sparkles count={80} scale={[9, 7, 9]} size={1.8} speed={0.3} color="#D6DEE8" opacity={0.55} />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <EffectComposer multisampling={0}>
        <Bloom intensity={1.05} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
        <ChromaticAberration offset={new THREE.Vector2(0.0009, 0.0009)} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.18} darkness={0.88} />
      </EffectComposer>
    </>
  );
}

export function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0.5, 8], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene />
    </Canvas>
  );
}
