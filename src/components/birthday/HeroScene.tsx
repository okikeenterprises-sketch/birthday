import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars, Environment, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import * as THREE from "three";

function CakeTier({
  y,
  radius,
  color,
  emissive,
}: {
  y: number;
  radius: number;
  color: string;
  emissive: string;
}) {
  return (
    <mesh position={[0, y, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, 0.6, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.35}
        metalness={0.4}
        roughness={0.25}
      />
    </mesh>
  );
}

function Candle({ x, z, lit }: { x: number; z: number; lit: boolean }) {
  const flameRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (flameRef.current && lit) {
      const t = clock.getElapsedTime();
      flameRef.current.scale.y = 1 + Math.sin(t * 12 + x * 5) * 0.15;
      flameRef.current.scale.x = 1 + Math.cos(t * 10 + z * 5) * 0.1;
    }
  });
  return (
    <group position={[x, 1.55, z]}>
      <mesh>
        <cylinderGeometry args={[0.06, 0.06, 0.4, 16]} />
        <meshStandardMaterial color="#f5f5f5" />
      </mesh>
      {lit && (
        <mesh ref={flameRef} position={[0, 0.32, 0]}>
          <coneGeometry args={[0.09, 0.28, 16]} />
          <meshStandardMaterial
            color="#ffd166"
            emissive="#ff8a3d"
            emissiveIntensity={3}
            toneMapped={false}
          />
        </mesh>
      )}
    </group>
  );
}

function FloatingCake({ lit }: { lit: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.25;
    }
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group} position={[0, -0.3, 0]}>
        <CakeTier y={0} radius={1.6} color="#1b1240" emissive="#7a2bff" />
        <CakeTier y={0.7} radius={1.15} color="#1a3a50" emissive="#22d3ee" />
        <CakeTier y={1.3} radius={0.75} color="#0f3a2a" emissive="#84ff5a" />
        {[-0.45, 0, 0.45].map((x, i) => (
          <Candle key={i} x={x} z={0} lit={lit} />
        ))}
        <Candle x={0} z={0.45} lit={lit} />
        <Candle x={0} z={-0.45} lit={lit} />
      </group>
    </Float>
  );
}

function FloatingCoin({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 1.4;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime()) * 0.15;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        <cylinderGeometry args={[0.45, 0.45, 0.08, 32]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.4}
          metalness={1}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function fireConfetti() {
  const end = Date.now() + 1200;
  const colors = ["#22d3ee", "#f472b6", "#a3ff5a", "#ffd166"];
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.7 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function HeroScene({ mounted }: { mounted: boolean }) {
  const [lit, setLit] = useState(false);
  const year = new Date().getFullYear();

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 pt-16">
      <div className="absolute inset-0 -z-10">
        {mounted && (
          <Canvas camera={{ position: [0, 1.5, 5.5], fov: 50 }} dpr={[1, 2]}>
            <color attach="background" args={["#0a0716"]} />
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
            <pointLight position={[-5, 3, -5]} intensity={1.2} color="#f472b6" />
            <pointLight position={[0, -3, 4]} intensity={0.6} color="#a3ff5a" />
            <Suspense fallback={null}>
              <FloatingCake lit={lit} />
              <FloatingCoin position={[-2.8, 1.2, -0.5]} />
              <FloatingCoin position={[2.8, -0.8, 0.5]} />
              <FloatingCoin position={[2.2, 1.8, -1]} />
              <Stars radius={50} depth={50} count={2000} factor={3} fade speed={1} />
              <Sparkles count={80} scale={8} size={3} speed={0.6} color="#f472b6" />
              <Environment preset="night" />
            </Suspense>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.4}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>
        )}
      </div>

      <div className="pointer-events-none relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/40 px-4 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-neon-lime" />
          status: <span className="text-neon-lime">deployed</span> · region: earth-1
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="holo-text text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl"
          style={{ textShadow: "0 0 60px rgba(244, 114, 182, 0.3)" }}
        >
          Happy Birthday
          <br />
          Rizz Bender
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-xl font-mono text-sm text-muted-foreground sm:text-base"
        >
          v{year}.0.0 — successfully deployed to production 🚀
          <br />
          full-stack · web3 · devops · 100% uptime human
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => {
              setLit(true);
              fireConfetti();
            }}
            className="group relative overflow-hidden rounded-full bg-foreground px-8 py-3 font-mono text-sm font-semibold text-background transition-transform hover:scale-105"
            style={{ boxShadow: "var(--shadow-glow)" }}
          >
            <span className="relative z-10">
              {lit ? "🔥 candles lit" : "$ light --candles"}
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-lime opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <a
            href="#wish"
            className="rounded-full border border-border bg-card/40 px-8 py-3 font-mono text-sm text-foreground backdrop-blur transition-colors hover:bg-card"
          >
            scroll for more →
          </a>
        </motion.div>
      </div>
    </section>
  );
}