"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Torus, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";

/**
 * Lightweight 3D decorative ring that frames the profile photo.
 *
 * Performance choices (per the "premium but never slow" rule):
 *  - single low-poly torus, no textures/models
 *  - dpr capped at 1.5, gentle Float animation
 *  - dynamically imported and only mounted on large screens
 *    (see Hero.tsx), skipped entirely for reduced-motion users.
 */
export default function Hero3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 3, 3]} intensity={1.4} color="#8b7ffd" />
        <directionalLight position={[-3, -2, 1]} intensity={0.8} color="#22d3ee" />
        <Float speed={1.3} rotationIntensity={0.8} floatIntensity={0.9}>
          <Torus args={[1.85, 0.14, 32, 128]} rotation={[0.5, 0.2, 0]}>
            <MeshDistortMaterial
              color="#6d5efc"
              emissive="#3b2ea8"
              emissiveIntensity={0.35}
              roughness={0.25}
              metalness={0.6}
              distort={0.25}
              speed={1.4}
            />
          </Torus>
        </Float>
      </Suspense>
    </Canvas>
  );
}
