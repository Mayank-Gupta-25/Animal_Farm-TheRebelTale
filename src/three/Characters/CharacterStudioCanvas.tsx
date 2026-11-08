import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { CharacterProfileData, CharacterAnimState } from '@/types/story';
import { CharacterRig } from './CharacterRig';
import { useStoryStore } from '@/store/useStoryStore';

interface CharacterStudioCanvasProps {
  character: CharacterProfileData;
  animState: CharacterAnimState;
  chapterOverride?: number;
}

export const CharacterStudioCanvas: React.FC<CharacterStudioCanvasProps> = ({
  character,
  animState,
  chapterOverride = 1,
}) => {
  const isReducedMotion = useStoryStore((s) => s.isReducedMotion);
  const studioCharacter: CharacterProfileData = {
    ...character,
    farmPosition: [0, 0, 0],
    defaultRotationY: 0.35,
  };

  return (
    <div className="relative h-full w-full select-none overflow-hidden rounded-lg bg-gradient-to-b from-[#1B221E] via-[#262C28] to-[#1A1715]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 1.85, 3.6], fov: 38 }}
      >
        <color attach="background" args={['#1E2320']} />
        <ambientLight intensity={0.75} color="#F2E9D8" />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.55}
          color="#FFE6B8"
          castShadow
        />
        <pointLight position={[-3, 2.5, -2]} intensity={0.65} color={character.colorAccent} />

        <Suspense fallback={null}>
          <group position={[0, -0.58, 0]}>
            {/* Wooden Stage Pedestal */}
            <mesh position={[0, -0.1, 0]} receiveShadow>
              <cylinderGeometry args={[1.35, 1.48, 0.2, 28]} />
              <meshStandardMaterial color="#302C27" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.18, 1.26, 32]} />
              <meshBasicMaterial color={character.colorAccent} />
            </mesh>

            <CharacterRig
              character={studioCharacter}
              animState={animState}
              isSelected={false}
              isHovered={false}
              isReducedMotion={isReducedMotion}
              chapterNumber={chapterOverride}
              faceCameraOnSelect={false}
            />

            <ContactShadows
              position={[0, 0.01, 0]}
              opacity={0.5}
              scale={4}
              blur={2}
              far={2.5}
            />
          </group>

          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={2.2}
            maxDistance={5.5}
            minPolarAngle={0.4}
            maxPolarAngle={Math.PI / 2 - 0.05}
            autoRotate={!isReducedMotion}
            autoRotateSpeed={1.1}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

