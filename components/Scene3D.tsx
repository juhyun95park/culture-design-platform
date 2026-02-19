"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import type * as THREE from "three";

function FloatingGeometry({
  position,
  geometry,
  color,
  scale = 1,
  rotationSpeed = 0.5,
}: {
  position: [number, number, number];
  geometry: "box" | "octahedron" | "icosahedron" | "torus" | "dodecahedron" | "cone";
  color: string;
  scale?: number;
  rotationSpeed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003 * rotationSpeed;
      meshRef.current.rotation.y += 0.005 * rotationSpeed;
      // Wave motion
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3;
    }
  });

  const GeometryComponent = () => {
    switch (geometry) {
      case "box":
        return <boxGeometry args={[1, 1, 1]} />;
      case "octahedron":
        return <octahedronGeometry args={[0.8]} />;
      case "icosahedron":
        return <icosahedronGeometry args={[0.7]} />;
      case "torus":
        return <torusGeometry args={[0.5, 0.2, 16, 32]} />;
      case "dodecahedron":
        return <dodecahedronGeometry args={[0.6]} />;
      case "cone":
        return <coneGeometry args={[0.5, 1, 8]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <GeometryComponent />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          emissive={color}
          emissiveIntensity={0.4}
          wireframe
        />
      </mesh>
    </Float>
  );
}

// Wave Particles Effect
function WaveParticles({ count = 500 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const { positions, originalPositions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const originalPositions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 40;
      
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      
      originalPositions[i * 3] = x;
      originalPositions[i * 3 + 1] = y;
      originalPositions[i * 3 + 2] = z;
    }
    return { positions, originalPositions };
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y += 0.0003;
      
      // Wave effect
      const positionAttribute = points.current.geometry.attributes.position;
      const array = positionAttribute.array as Float32Array;
      
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = originalPositions[i3];
        const y = originalPositions[i3 + 1];
        
        // Apply wave motion
        array[i3 + 1] = y + Math.sin(state.clock.elapsedTime * 0.5 + x * 0.1) * 0.5;
        array[i3] = x + Math.cos(state.clock.elapsedTime * 0.3 + y * 0.1) * 0.3;
      }
      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#FF6B4A"
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

// Connecting Lines between particles
function ConnectionLines({ count = 50 }: { count?: number }) {
  const lines = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 6);
    for (let i = 0; i < count; i++) {
      positions[i * 6] = (Math.random() - 0.5) * 20;
      positions[i * 6 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 6 + 2] = (Math.random() - 0.5) * 20;
      positions[i * 6 + 3] = (Math.random() - 0.5) * 20;
      positions[i * 6 + 4] = (Math.random() - 0.5) * 20;
      positions[i * 6 + 5] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  useFrame((state) => {
    if (lines.current) {
      lines.current.rotation.y += 0.0002;
      lines.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <lineSegments ref={lines}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#FF6B4A" transparent opacity={0.15} />
    </lineSegments>
  );
}

function Scene() {
  const geometries: Array<{
    position: [number, number, number];
    geometry: "box" | "octahedron" | "icosahedron" | "torus" | "dodecahedron" | "cone";
    color: string;
    scale: number;
  }> = [
    { position: [-4, 2, -5], geometry: "octahedron", color: "#FF6B4A", scale: 1.2 },
    { position: [5, -1, -8], geometry: "icosahedron", color: "#FF8B5A", scale: 1.5 },
    { position: [-3, -3, -6], geometry: "torus", color: "#FF6B4A", scale: 1 },
    { position: [4, 3, -7], geometry: "box", color: "#FF9B6A", scale: 0.8 },
    { position: [0, -4, -10], geometry: "dodecahedron", color: "#FF7B5A", scale: 1.8 },
    { position: [-6, 0, -9], geometry: "cone", color: "#FF6B4A", scale: 1.3 },
    { position: [6, 1, -6], geometry: "torus", color: "#FF8B5A", scale: 0.9 },
    { position: [2, 4, -8], geometry: "octahedron", color: "#FF6B4A", scale: 1.1 },
    { position: [-5, 4, -12], geometry: "icosahedron", color: "#FF9B6A", scale: 1.4 },
    { position: [7, -3, -11], geometry: "dodecahedron", color: "#FF7B5A", scale: 1.0 },
  ];

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#FF6B4A" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FF8B5A" />
      <pointLight position={[0, 0, 5]} intensity={0.3} color="#FFFFFF" />

      {geometries.map((geo, index) => (
        <FloatingGeometry
          key={index}
          position={geo.position}
          geometry={geo.geometry}
          color={geo.color}
          scale={geo.scale}
          rotationSpeed={0.3 + index * 0.1}
        />
      ))}

      <WaveParticles count={400} />
      <ConnectionLines count={80} />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
      {/* Gradient overlay – blend 3D into black */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/40 to-black/80 pointer-events-none" />
    </div>
  );
}
