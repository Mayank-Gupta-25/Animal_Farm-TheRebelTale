import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FarmEnvironmentPreset } from '@/types/story';

interface TerrainAndFoliageProps {
  preset: FarmEnvironmentPreset;
  isReducedMotion: boolean;
}

export function TerrainAndFoliage({ preset, isReducedMotion }: TerrainAndFoliageProps) {
  const groundMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const foliageMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const treesGroupRef = useRef<THREE.Group>(null);

  const targetGroundColor = useMemo(() => new THREE.Color(preset.groundColor), [preset.groundColor]);
  const targetFoliageColor = useMemo(() => new THREE.Color(preset.foliageColor), [preset.foliageColor]);

  const treePositions = useMemo<Array<{ pos: [number, number, number]; scale: number; phase: number }>>(
    () => [
      { pos: [-13, 0, -9], scale: 1.25, phase: 0.1 },
      { pos: [-11.5, 0, -6.5], scale: 0.95, phase: 1.2 },
      { pos: [-14, 0, -1], scale: 1.15, phase: 2.3 },
      { pos: [-12, 0, 8.5], scale: 1.05, phase: 0.8 },
      { pos: [12.5, 0, -8.5], scale: 1.3, phase: 1.7 },
      { pos: [14, 0, -2.5], scale: 1.1, phase: 2.9 },
      { pos: [12.8, 0, 4.5], scale: 1.2, phase: 0.4 },
      { pos: [10.5, 0, 8.2], scale: 0.9, phase: 1.9 },
      { pos: [-4.8, 0, -11.5], scale: 1.15, phase: 2.1 },
      { pos: [5.5, 0, -11.2], scale: 1.05, phase: 0.6 },
    ],
    []
  );

  useFrame((state, delta) => {
    const lerpFactor = Math.min(1, delta * 2.5);
    if (groundMatRef.current) {
      groundMatRef.current.color.lerp(targetGroundColor, lerpFactor);
    }
    if (foliageMatRef.current) {
      foliageMatRef.current.color.lerp(targetFoliageColor, lerpFactor);
    }

    if (isReducedMotion || !treesGroupRef.current) return;

    const t = state.clock.elapsedTime;
    treesGroupRef.current.children.forEach((tree, idx) => {
      const cfg = treePositions[idx];
      if (!cfg) return;
      tree.rotation.z = Math.sin(t * 1.1 + cfg.phase) * 0.032;
      tree.rotation.x = Math.cos(t * 0.85 + cfg.phase) * 0.02;
    });
  });

  return (
    <group>
      {/* Main Pasture Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[38, 48]} />
        <meshStandardMaterial
          ref={groundMatRef}
          color={preset.groundColor}
          roughness={0.92}
          metalness={0.04}
        />
      </mesh>

      {/* Distant Rolling Hills */}
      {[
        { pos: [-18, -0.8, -18] as [number, number, number], r: 10, h: 4.5 },
        { pos: [16, -0.8, -19] as [number, number, number], r: 12, h: 5.2 },
        { pos: [-22, -1.0, 6] as [number, number, number], r: 9, h: 3.6 },
        { pos: [21, -1.0, 5] as [number, number, number], r: 10, h: 4.0 },
      ].map((hill, idx) => (
        <mesh key={idx} position={hill.pos} receiveShadow>
          <coneGeometry args={[hill.r, hill.h, 9]} />
          <meshStandardMaterial color={preset.groundColor} roughness={0.95} flatShading />
        </mesh>
      ))}

      {/* Central Dirt Roads Connecting Landmarks */}
      {/* Road from Gate (0,0,9) to Council Green (0,0,1) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 4.8]} receiveShadow>
        <planeGeometry args={[1.9, 8.5]} />
        <meshStandardMaterial color="#6E5A44" roughness={0.95} />
      </mesh>
      {/* Branch to Barn (-7.5, 0, -3.5) */}
      <mesh rotation={[-Math.PI / 2, 0, 0.82]} position={[-3.8, 0.01, -1.2]} receiveShadow>
        <planeGeometry args={[1.5, 8.8]} />
        <meshStandardMaterial color="#6E5A44" roughness={0.95} />
      </mesh>
      {/* Branch to Farmhouse (7.8, 0, -4.2) */}
      <mesh rotation={[-Math.PI / 2, 0, -0.85]} position={[3.9, 0.01, -1.6]} receiveShadow>
        <planeGeometry args={[1.5, 9.2]} />
        <meshStandardMaterial color="#6E5A44" roughness={0.95} />
      </mesh>
      {/* Path up to Windmill Knoll (0.5, 0, -9.2) */}
      <mesh rotation={[-Math.PI / 2, 0, -0.05]} position={[0.25, 0.01, -4.0]} receiveShadow>
        <planeGeometry args={[1.4, 8.2]} />
        <meshStandardMaterial color="#6E5A44" roughness={0.95} />
      </mesh>

      {/* Stylized Low-Poly Trees */}
      <group ref={treesGroupRef}>
        {treePositions.map((t, idx) => (
          <group key={idx} position={t.pos} scale={t.scale}>
            {/* Trunk */}
            <mesh position={[0, 0.7, 0]} castShadow>
              <cylinderGeometry args={[0.16, 0.24, 1.4, 6]} />
              <meshStandardMaterial color="#4A3728" roughness={0.9} flatShading />
            </mesh>
            {/* Foliage Tier 1 */}
            <mesh position={[0, 1.8, 0]} castShadow>
              <coneGeometry args={[1.05, 1.8, 7]} />
              <meshStandardMaterial
                ref={idx === 0 ? foliageMatRef : undefined}
                color={preset.foliageColor}
                roughness={0.85}
                flatShading
              />
            </mesh>
            {/* Foliage Tier 2 */}
            <mesh position={[0, 2.7, 0]} castShadow>
              <coneGeometry args={[0.78, 1.4, 7]} />
              <meshStandardMaterial color={preset.foliageColor} roughness={0.85} flatShading />
            </mesh>
          </group>
        ))}
      </group>

      {/* Environmental Props: Haystacks, Water Trough, Stone Well */}
      {/* Haystacks near Barn & Fields */}
      {[
        [-4.2, 0, 2.2],
        [-3.3, 0, 2.7],
        [-9.8, 0, 1.5],
      ].map((pos, idx) => (
        <group key={idx} position={pos as [number, number, number]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <coneGeometry args={[0.75, 1.0, 8]} />
            <meshStandardMaterial color="#C8A24E" roughness={0.9} flatShading />
          </mesh>
        </group>
      ))}

      {/* Wooden Water Trough */}
      <group position={[-3.5, 0, -3.8]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <boxGeometry args={[1.4, 0.45, 0.65]} />
          <meshStandardMaterial color="#594332" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[1.24, 0.15, 0.5]} />
          <meshStandardMaterial color="#3B6E8C" roughness={0.2} metalness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

