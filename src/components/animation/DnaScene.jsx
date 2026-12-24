import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function HelixParticles({ color = "#00f2fe", position = [0, 0, 0], rotationSpeed = 0.4 }) {
  const pointsRef = useRef(null);

  const particlesPosition = useMemo(() => {
    const positions = [];
    const height = 12;
    const radius = 1.6;
    const turns = 2.5;
    const strandPoints = 1500;
    const rungs = 36;
    const rungPoints = 35;

    for (let i = 0; i < strandPoints; i++) {
      const t = i / strandPoints;
      const y = (t - 0.5) * height;
      const angle = t * Math.PI * 2 * turns;
      const jitter = () => (Math.random() - 0.5) * 0.18;

      positions.push(
        Math.cos(angle) * radius + jitter(),
        y + jitter(),
        Math.sin(angle) * radius + jitter()
      );
      positions.push(
        Math.cos(angle + Math.PI) * radius + jitter(),
        y + jitter(),
        Math.sin(angle + Math.PI) * radius + jitter()
      );
    }

    for (let r = 0; r < rungs; r++) {
      const t = r / rungs;
      const y = (t - 0.5) * height;
      const angle = t * Math.PI * 2 * turns;

      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;

      for (let p = 0; p < rungPoints; p++) {
        const lerp = p / rungPoints;
        const jitter = () => (Math.random() - 0.5) * 0.08;
        positions.push(
          x1 + (x2 - x1) * lerp + jitter(),
          y + jitter(),
          z1 + (z2 - z1) * lerp + jitter()
        );
      }
    }

    return new Float32Array(positions);
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <group rotation={[0, 0, -Math.PI / 5]}>
      <points ref={pointsRef} position={position}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesPosition.length / 3}
            array={particlesPosition}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color={color}
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function DnaScene() {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0, 8.5], fov: 50 }} gl={{ alpha: true }}>
        <HelixParticles color="#ffffff" position={[0, 0, 0]} rotationSpeed={0.35} />
      </Canvas>
    </div>
  );
}

