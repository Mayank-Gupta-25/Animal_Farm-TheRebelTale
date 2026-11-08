import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FarmStateKey } from '@/types/story';

interface AmbientAnimalsProps {
  farmState: FarmStateKey;
  isReducedMotion: boolean;
}

export function AmbientAnimals({ farmState, isReducedMotion }: AmbientAnimalsProps) {
  const horseHeadRef = useRef<THREE.Group>(null);
  const sheepGroupRef = useRef<THREE.Group>(null);
  const chickensGroupRef = useRef<THREE.Group>(null);

  const isPigsUpright = farmState === 'transformation';

  useFrame((state) => {
    if (isReducedMotion) return;
    const t = state.clock.elapsedTime;

    // Horse gently nodding head
    if (horseHeadRef.current) {
      horseHeadRef.current.rotation.x = Math.sin(t * 1.6) * 0.14;
    }

    // Grazing sheep subtle movement
    if (sheepGroupRef.current) {
      sheepGroupRef.current.children.forEach((sheep, i) => {
        sheep.position.y = Math.abs(Math.sin(t * 1.4 + i)) * 0.05;
        sheep.rotation.y = Math.sin(t * 0.4 + i * 1.7) * 0.35 + 0.5;
      });
    }

    // Chickens wandering / pecking
    if (chickensGroupRef.current) {
      chickensGroupRef.current.children.forEach((hen, i) => {
        hen.rotation.z = Math.sin(t * 4.5 + i * 2) * 0.15;
      });
    }
  });

  return (
    <group>
      {/* Boxer & Clover (Draft Horses near Barn/Fields) */}
      <group position={[-4.8, 0, -0.5]} rotation={[0, 0.7, 0]}>
        {/* Body */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <boxGeometry args={[0.55, 0.55, 1.15]} />
          <meshStandardMaterial color="#4E3325" roughness={0.85} flatShading />
        </mesh>
        {/* Legs */}
        {[
          [-0.18, 0.25, 0.4],
          [0.18, 0.25, 0.4],
          [-0.18, 0.25, -0.4],
          [0.18, 0.25, -0.4],
        ].map((leg, i) => (
          <mesh key={i} position={leg as [number, number, number]} castShadow>
            <boxGeometry args={[0.14, 0.5, 0.14]} />
            <meshStandardMaterial color="#38241A" roughness={0.9} />
          </mesh>
        ))}
        {/* Animated Neck & Head */}
        <group ref={horseHeadRef} position={[0, 0.85, 0.52]}>
          <mesh position={[0, 0.22, 0.15]} rotation={[0.45, 0, 0]} castShadow>
            <boxGeometry args={[0.26, 0.5, 0.35]} />
            <meshStandardMaterial color="#4E3325" roughness={0.85} flatShading />
          </mesh>
          {/* White stripe on Boxer's nose */}
          <mesh position={[0, 0.25, 0.34]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.08, 0.3, 0.05]} />
            <meshStandardMaterial color="#F2E9D8" roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Grazing Sheep Flock in the East Meadow */}
      <group ref={sheepGroupRef} position={[4.5, 0, 3.2]}>
        {[
          [0, 0, 0],
          [1.2, 0, 0.7],
          [-0.9, 0, 1.1],
          [0.6, 0, -1.0],
        ].map((pos, idx) => (
          <group key={idx} position={pos as [number, number, number]}>
            <mesh position={[0, 0.35, 0]} castShadow>
              <dodecahedronGeometry args={[0.32, 0]} />
              <meshStandardMaterial color="#EAE3D2" roughness={0.95} flatShading />
            </mesh>
            <mesh position={[0, 0.38, 0.28]} castShadow>
              <boxGeometry args={[0.2, 0.2, 0.24]} />
              <meshStandardMaterial color="#2D2A27" roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Chickens near the Barn */}
      <group ref={chickensGroupRef} position={[-5.2, 0, -4.8]}>
        {[
          [0, 0, 0],
          [0.55, 0, 0.35],
          [-0.4, 0, 0.5],
        ].map((pos, idx) => (
          <group key={idx} position={pos as [number, number, number]}>
            <mesh position={[0, 0.16, 0]} castShadow>
              <coneGeometry args={[0.14, 0.26, 5]} />
              <meshStandardMaterial color="#D9C398" roughness={0.85} flatShading />
            </mesh>
          </group>
        ))}
      </group>

      {/* Pigs near Council Green / Farmhouse (standing upright in Chapter 10!) */}
      <group position={isPigsUpright ? [5.2, 0, -2.2] : [1.4, 0, 0.4]}>
        {[
          [0, 0, 0],
          [0.85, 0, -0.45],
        ].map((pos, idx) => (
          <group key={idx} position={pos as [number, number, number]}>
            <mesh
              position={isPigsUpright ? [0, 0.55, 0] : [0, 0.32, 0]}
              rotation={isPigsUpright ? [0, -0.4, 0] : [Math.PI / 2, 0, 0]}
              castShadow
            >
              <capsuleGeometry args={[0.22, 0.38, 4, 8]} />
              <meshStandardMaterial
                color={idx === 0 ? '#8C584C' : '#D99B8C'}
                roughness={0.8}
                flatShading
              />
            </mesh>
            {/* Human coat in Chapter 10 Transformation */}
            {isPigsUpright && (
              <mesh position={[0, 0.5, 0]}>
                <cylinderGeometry args={[0.24, 0.27, 0.42, 8]} />
                <meshStandardMaterial color="#202421" roughness={0.85} />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </group>
  );
}

