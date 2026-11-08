import React, { useRef } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { CharacterProfileData, CharacterAnimState } from '@/types/story';

interface CharacterRigProps {
  character: CharacterProfileData;
  animState?: CharacterAnimState;
  isSelected?: boolean;
  isHovered?: boolean;
  isReducedMotion?: boolean;
  chapterNumber?: number;
  faceCameraOnSelect?: boolean;
  onClick?: (e: ThreeEvent<MouseEvent>) => void;
  onPointerOver?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut?: (e: ThreeEvent<PointerEvent>) => void;
}

/**
 * Articulated low-poly 3D procedural character rig supporting all 8 species types
 * and 16 character profiles with custom silhouette details, accessories, and
 * 4 distinct animation states ('idle', 'walk', 'action', 'secondary').
 */
export const CharacterRig: React.FC<CharacterRigProps> = ({
  character,
  animState = 'idle',
  isSelected = false,
  isHovered = false,
  isReducedMotion = false,
  chapterNumber = 1,
  faceCameraOnSelect = true,
  onClick,
  onPointerOver,
  onPointerOut,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const legFLRef = useRef<THREE.Group>(null);
  const legFRRef = useRef<THREE.Group>(null);
  const legBLRef = useRef<THREE.Group>(null);
  const legBRRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);
  const wingLRef = useRef<THREE.Group>(null);
  const wingRRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const isNapoleonBipedal =
    character.id === 'napoleon' &&
    (chapterNumber === 10 || animState === 'secondary');

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Smoothly turn toward camera when selected in the 3D farm
    if (rootRef.current && faceCameraOnSelect) {
      let targetYaw = character.defaultRotationY;
      if (isSelected) {
        const worldPos = new THREE.Vector3();
        rootRef.current.getWorldPosition(worldPos);
        const dx = state.camera.position.x - worldPos.x;
        const dz = state.camera.position.z - worldPos.z;
        targetYaw = Math.atan2(dx, dz);
      }
      const diff =
        ((targetYaw - rootRef.current.rotation.y + Math.PI * 3) %
          (Math.PI * 2)) -
        Math.PI;
      rootRef.current.rotation.y += diff * Math.min(1, delta * 5);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isSelected ? 1.4 : 0.6);
    }

    if (isReducedMotion) return;

    // Reset base transforms before applying procedural clip
    const phase = t * 2.5 + character.farmPosition[0] * 0.3;
    let bodyY = 0;
    let bodyPitch = 0;
    let bodyRoll = 0;
    let headPitch = 0;
    let headYaw = 0;
    let legSwing = 0;
    let frontRaise = 0;
    let tailWag = Math.sin(t * 4) * 0.15;
    let wingFlap = 0;

    if (animState === 'idle') {
      bodyY = Math.sin(phase) * 0.025;
      headPitch = Math.sin(phase * 0.8) * 0.08;
      headYaw = Math.sin(phase * 0.5) * 0.12;
      wingFlap = Math.sin(phase * 0.9) * 0.06;
    } else if (animState === 'walk') {
      const walkClock = t * 6.5;
      bodyY = Math.abs(Math.sin(walkClock)) * 0.055;
      bodyRoll = Math.sin(walkClock) * 0.04;
      headPitch = Math.sin(walkClock * 2) * 0.07;
      legSwing = Math.sin(walkClock) * 0.45;
      tailWag = Math.sin(walkClock * 1.5) * 0.3;
      wingFlap = Math.abs(Math.sin(walkClock)) * 0.35;
    } else if (animState === 'action') {
      const actClock = t * 4.2;
      if (character.id === 'squealer') {
        // Skipping side to side
        bodyY = Math.abs(Math.sin(actClock * 1.4)) * 0.14;
        bodyRoll = Math.sin(actClock * 1.4) * 0.18;
        headYaw = Math.sin(actClock * 1.4) * 0.28;
        tailWag = Math.sin(actClock * 3) * 0.55;
      } else if (character.id === 'boxer') {
        // Heavy straining haul
        bodyPitch = 0.18 + Math.sin(actClock) * 0.06;
        headPitch = 0.25 + Math.sin(actClock) * 0.1;
        legSwing = Math.sin(actClock * 0.8) * 0.32;
      } else if (character.speciesType === 'raven') {
        // Wing spread sermon
        bodyY = Math.sin(actClock * 1.5) * 0.08;
        headPitch = -0.2 + Math.sin(actClock * 2) * 0.15;
        wingFlap = 0.65 + Math.sin(actClock * 3) * 0.35;
      } else if (character.speciesType === 'dog') {
        // Snarl lunge
        bodyPitch = -0.14 + Math.sin(actClock * 2) * 0.06;
        headPitch = 0.15 + Math.sin(actClock * 3) * 0.1;
        frontRaise = Math.max(0, Math.sin(actClock * 2)) * 0.25;
      } else {
        // Emphatic speech / gesture
        bodyY = Math.abs(Math.sin(actClock)) * 0.06;
        bodyPitch = -0.08 + Math.sin(actClock) * 0.05;
        headPitch = Math.sin(actClock * 1.6) * 0.18;
        headYaw = Math.cos(actClock * 0.9) * 0.22;
        frontRaise = Math.max(0, Math.sin(actClock)) * 0.3;
      }
    } else if (animState === 'secondary') {
      const secClock = t * 3.6;
      bodyY = Math.sin(secClock * 1.5) * 0.05;
      headYaw = Math.sin(secClock * 1.8) * 0.32;
      headPitch = Math.cos(secClock * 1.4) * 0.16;
      legSwing = Math.sin(secClock) * 0.22;
      tailWag = Math.sin(secClock * 3) * 0.45;
      wingFlap = Math.abs(Math.sin(secClock * 2.5)) * 0.5;
    }

    if (bodyRef.current) {
      bodyRef.current.position.y = bodyY;
      bodyRef.current.rotation.x = isNapoleonBipedal ? -0.95 : bodyPitch;
      bodyRef.current.rotation.z = bodyRoll;
    }

    if (headRef.current) {
      headRef.current.rotation.x = isNapoleonBipedal ? 0.75 + headPitch : headPitch;
      headRef.current.rotation.y = headYaw;
    }

    if (legFLRef.current) {
      legFLRef.current.rotation.x = legSwing - frontRaise;
    }
    if (legFRRef.current) {
      legFRRef.current.rotation.x = -legSwing + frontRaise * 0.5;
    }
    if (legBLRef.current) {
      legBLRef.current.rotation.x = -legSwing;
    }
    if (legBRRef.current) {
      legBRRef.current.rotation.x = legSwing;
    }
    if (tailRef.current) {
      tailRef.current.rotation.z = tailWag;
    }
    if (wingLRef.current) {
      wingLRef.current.rotation.z = wingFlap;
    }
    if (wingRRef.current) {
      wingRRef.current.rotation.z = -wingFlap;
    }
  });

  const renderSpeciesGeometry = () => {
    switch (character.speciesType) {
      case 'boar':
        return (
          <group ref={bodyRef} position={[0, isNapoleonBipedal ? 0.65 : 0, 0]}>
            {/* Torso */}
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.68, 0.52, 1.05]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.82} />
            </mesh>
            {/* Napoleon's Chapter 10 wool coat or military ribbon */}
            {character.id === 'napoleon' && (
              <>
                <mesh position={[0, 0.54, 0.05]} castShadow>
                  <boxGeometry args={[0.72, 0.48, 0.72]} />
                  <meshStandardMaterial
                    color={isNapoleonBipedal ? '#1E2522' : '#2C2623'}
                    roughness={0.75}
                  />
                </mesh>
                {/* Gold medal on chest */}
                <mesh position={[0.18, 0.6, 0.54]} castShadow>
                  <dodecahedronGeometry args={[0.08, 0]} />
                  <meshStandardMaterial color="#D5AA55" metalness={0.6} roughness={0.3} />
                </mesh>
              </>
            )}
            {/* Snowball's chalk blueprint scroll on back */}
            {character.id === 'snowball' && (
              <mesh position={[0.26, 0.82, -0.05]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.07, 0.07, 0.48, 10]} />
                <meshStandardMaterial color="#F2E9D8" roughness={0.6} />
              </mesh>
            )}
            {/* Head group */}
            <group ref={headRef} position={[0, 0.62, 0.58]}>
              <mesh position={[0, 0, 0.12]} castShadow>
                <boxGeometry args={[0.48, 0.42, 0.46]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              {/* Snout */}
              <mesh position={[0, -0.06, 0.4]} castShadow>
                <boxGeometry args={[0.28, 0.22, 0.2]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.75} />
              </mesh>
              {/* Ears */}
              <mesh position={[-0.2, 0.22, 0.08]} rotation={[0.2, 0, 0.35]} castShadow>
                <boxGeometry args={[0.14, 0.18, 0.08]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              <mesh position={[0.2, 0.22, 0.08]} rotation={[0.2, 0, -0.35]} castShadow>
                <boxGeometry args={[0.14, 0.18, 0.08]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              {/* Eyes */}
              <mesh position={[-0.14, 0.06, 0.34]}>
                <boxGeometry args={[0.05, 0.05, 0.04]} />
                <meshStandardMaterial color="#181512" />
              </mesh>
              <mesh position={[0.14, 0.06, 0.34]}>
                <boxGeometry args={[0.05, 0.05, 0.04]} />
                <meshStandardMaterial color="#181512" />
              </mesh>
              {/* Old Major or Napoleon Tusks */}
              {(character.id === 'old-major' || character.id === 'napoleon') && (
                <>
                  <mesh position={[-0.14, -0.1, 0.44]} rotation={[-0.4, 0, 0]} castShadow>
                    <coneGeometry args={[0.035, 0.16, 5]} />
                    <meshStandardMaterial color="#F2E9D8" roughness={0.4} />
                  </mesh>
                  <mesh position={[0.14, -0.1, 0.44]} rotation={[-0.4, 0, 0]} castShadow>
                    <coneGeometry args={[0.035, 0.16, 5]} />
                    <meshStandardMaterial color="#F2E9D8" roughness={0.4} />
                  </mesh>
                </>
              )}
              {/* Napoleon's Bowler Hat in Chapter 10 */}
              {isNapoleonBipedal && (
                <group position={[0, 0.26, 0.12]}>
                  <mesh castShadow>
                    <cylinderGeometry args={[0.26, 0.26, 0.04, 12]} />
                    <meshStandardMaterial color="#181512" roughness={0.6} />
                  </mesh>
                  <mesh position={[0, 0.12, 0]} castShadow>
                    <cylinderGeometry args={[0.18, 0.2, 0.22, 12]} />
                    <meshStandardMaterial color="#181512" roughness={0.6} />
                  </mesh>
                </group>
              )}
            </group>
            {/* Tail */}
            <group ref={tailRef} position={[0, 0.62, -0.54]}>
              <mesh position={[0, 0.05, -0.08]} rotation={[0.5, 0, 0]}>
                <boxGeometry args={[0.08, 0.08, 0.22]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.8} />
              </mesh>
            </group>
            {/* 4 Articulated Legs */}
            <group ref={legFLRef} position={[-0.22, 0.26, 0.34]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <boxGeometry args={[0.15, 0.3, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
              {isNapoleonBipedal && (
                /* Whip held in trotter */
                <mesh position={[0.08, -0.26, 0.28]} rotation={[Math.PI / 3, 0, 0]}>
                  <cylinderGeometry args={[0.018, 0.01, 0.75, 6]} />
                  <meshStandardMaterial color="#3A2314" roughness={0.7} />
                </mesh>
              )}
            </group>
            <group ref={legFRRef} position={[0.22, 0.26, 0.34]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <boxGeometry args={[0.15, 0.3, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBLRef} position={[-0.22, 0.26, -0.34]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <boxGeometry args={[0.15, 0.3, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.22, 0.26, -0.34]}>
              <mesh position={[0, -0.13, 0]} castShadow>
                <boxGeometry args={[0.15, 0.3, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );

      case 'horse':
      case 'donkey': {
        const isDonkey = character.speciesType === 'donkey';
        return (
          <group ref={bodyRef}>
            {/* Barrel Torso */}
            <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.66, 0.62, 1.38]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
            </mesh>
            {/* Neck & Head */}
            <group ref={headRef} position={[0, 1.12, 0.58]}>
              {/* Neck */}
              <mesh position={[0, 0.24, 0.12]} rotation={[0.42, 0, 0]} castShadow>
                <boxGeometry args={[0.32, 0.64, 0.36]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              {/* Mane */}
              <mesh position={[0, 0.32, -0.06]} rotation={[0.42, 0, 0]} castShadow>
                <boxGeometry args={[0.1, 0.6, 0.12]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
              {/* Mollie's Scarlet Ribbons */}
              {character.id === 'mollie' && (
                <>
                  <mesh position={[0.1, 0.42, 0.02]} castShadow>
                    <boxGeometry args={[0.16, 0.12, 0.18]} />
                    <meshStandardMaterial color="#B83B2E" roughness={0.5} />
                  </mesh>
                  <mesh position={[-0.1, 0.26, -0.04]} castShadow>
                    <boxGeometry args={[0.16, 0.12, 0.18]} />
                    <meshStandardMaterial color="#B83B2E" roughness={0.5} />
                  </mesh>
                </>
              )}
              {/* Head / Muzzle */}
              <mesh position={[0, 0.52, 0.38]} rotation={[0.35, 0, 0]} castShadow>
                <boxGeometry args={[0.3, 0.28, 0.56]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.78} />
              </mesh>
              {/* Boxer's iconic white nose stripe */}
              {character.id === 'boxer' && (
                <mesh position={[0, 0.58, 0.44]} rotation={[0.35, 0, 0]}>
                  <boxGeometry args={[0.1, 0.18, 0.48]} />
                  <meshStandardMaterial color="#F2E9D8" roughness={0.6} />
                </mesh>
              )}
              {/* Ears (longer for Benjamin the Donkey) */}
              <mesh
                position={[-0.12, isDonkey ? 0.84 : 0.74, 0.2]}
                rotation={[-0.1, 0, 0.18]}
                castShadow
              >
                <boxGeometry args={[0.08, isDonkey ? 0.38 : 0.18, 0.08]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              <mesh
                position={[0.12, isDonkey ? 0.84 : 0.74, 0.2]}
                rotation={[-0.1, 0, -0.18]}
                castShadow
              >
                <boxGeometry args={[0.08, isDonkey ? 0.38 : 0.18, 0.08]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
            </group>
            {/* Tail */}
            <group ref={tailRef} position={[0, 0.96, -0.7]}>
              <mesh position={[0, -0.24, -0.08]} rotation={[-0.25, 0, 0]} castShadow>
                <boxGeometry args={[0.14, 0.52, 0.14]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
            {/* 4 Long Articulated Equine Legs */}
            <group ref={legFLRef} position={[-0.22, 0.58, 0.48]}>
              <mesh position={[0, -0.29, 0]} castShadow>
                <boxGeometry args={[0.16, 0.58, 0.16]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
              <mesh position={[0, -0.54, 0]}>
                <boxGeometry args={[0.17, 0.1, 0.18]} />
                <meshStandardMaterial
                  color={character.id === 'boxer' ? '#EAE0D0' : '#231F1C'}
                  roughness={0.7}
                />
              </mesh>
            </group>
            <group ref={legFRRef} position={[0.22, 0.58, 0.48]}>
              <mesh position={[0, -0.29, 0]} castShadow>
                <boxGeometry args={[0.16, 0.58, 0.16]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
              <mesh position={[0, -0.54, 0]}>
                <boxGeometry args={[0.17, 0.1, 0.18]} />
                <meshStandardMaterial
                  color={character.id === 'boxer' ? '#EAE0D0' : '#231F1C'}
                  roughness={0.7}
                />
              </mesh>
            </group>
            <group ref={legBLRef} position={[-0.22, 0.58, -0.48]}>
              <mesh position={[0, -0.29, 0]} castShadow>
                <boxGeometry args={[0.16, 0.58, 0.16]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.22, 0.58, -0.48]}>
              <mesh position={[0, -0.29, 0]} castShadow>
                <boxGeometry args={[0.16, 0.58, 0.16]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );
      }

      case 'raven':
        return (
          <group>
            {/* Wooden fence post perch */}
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.11, 0.13, 0.9, 8]} />
              <meshStandardMaterial color="#4A3828" roughness={0.9} />
            </mesh>
            <group ref={bodyRef} position={[0, 0.9, 0]}>
              {/* Raven body */}
              <mesh position={[0, 0.22, 0]} rotation={[-0.25, 0, 0]} castShadow>
                <boxGeometry args={[0.3, 0.38, 0.46]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.5} metalness={0.2} />
              </mesh>
              {/* Head & Beak */}
              <group ref={headRef} position={[0, 0.44, 0.16]}>
                <mesh castShadow>
                  <boxGeometry args={[0.24, 0.22, 0.26]} />
                  <meshStandardMaterial color={character.colorPrimary} roughness={0.5} />
                </mesh>
                <mesh position={[0, -0.02, 0.22]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <coneGeometry args={[0.06, 0.24, 5]} />
                  <meshStandardMaterial color="#D5AA55" roughness={0.4} />
                </mesh>
              </group>
              {/* Wings */}
              <group ref={wingLRef} position={[-0.16, 0.28, 0]}>
                <mesh position={[-0.16, -0.04, -0.04]} rotation={[0, 0, -0.2]} castShadow>
                  <boxGeometry args={[0.34, 0.08, 0.4]} />
                  <meshStandardMaterial color={character.colorSecondary} roughness={0.55} />
                </mesh>
              </group>
              <group ref={wingRRef} position={[0.16, 0.28, 0]}>
                <mesh position={[0.16, -0.04, -0.04]} rotation={[0, 0, 0.2]} castShadow>
                  <boxGeometry args={[0.34, 0.08, 0.4]} />
                  <meshStandardMaterial color={character.colorSecondary} roughness={0.55} />
                </mesh>
              </group>
            </group>
          </group>
        );

      case 'dog':
        return (
          <group ref={bodyRef}>
            {/* Lithe guard dog torso */}
            <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.44, 0.4, 0.96]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
            </mesh>
            {/* Brass-studded collar */}
            <mesh position={[0, 0.62, 0.42]} rotation={[0.5, 0, 0]} castShadow>
              <torusGeometry args={[0.22, 0.045, 8, 12]} />
              <meshStandardMaterial color="#D5AA55" metalness={0.65} roughness={0.3} />
            </mesh>
            {/* Head */}
            <group ref={headRef} position={[0, 0.74, 0.48]}>
              <mesh position={[0, 0.06, 0.1]} castShadow>
                <boxGeometry args={[0.34, 0.3, 0.36]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              <mesh position={[0, 0, 0.34]} castShadow>
                <boxGeometry args={[0.2, 0.16, 0.24]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.8} />
              </mesh>
              {/* Pointed ears */}
              <mesh position={[-0.12, 0.26, 0.06]} castShadow>
                <coneGeometry args={[0.06, 0.18, 4]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
              <mesh position={[0.12, 0.26, 0.06]} castShadow>
                <coneGeometry args={[0.06, 0.18, 4]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
            </group>
            {/* Tail */}
            <group ref={tailRef} position={[0, 0.62, -0.48]}>
              <mesh position={[0, 0.08, -0.14]} rotation={[-0.4, 0, 0]}>
                <boxGeometry args={[0.08, 0.08, 0.32]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
            </group>
            {/* 4 Legs */}
            <group ref={legFLRef} position={[-0.15, 0.34, 0.34]}>
              <mesh position={[0, -0.17, 0]} castShadow>
                <boxGeometry args={[0.11, 0.36, 0.11]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legFRRef} position={[0.15, 0.34, 0.34]}>
              <mesh position={[0, -0.17, 0]} castShadow>
                <boxGeometry args={[0.11, 0.36, 0.11]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBLRef} position={[-0.15, 0.34, -0.34]}>
              <mesh position={[0, -0.17, 0]} castShadow>
                <boxGeometry args={[0.11, 0.36, 0.11]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.15, 0.34, -0.34]}>
              <mesh position={[0, -0.17, 0]} castShadow>
                <boxGeometry args={[0.11, 0.36, 0.11]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );

      case 'sheep':
        return (
          <group ref={bodyRef}>
            {/* Fluffy wool fleece */}
            <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
              <dodecahedronGeometry args={[0.48, 1]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.95} />
            </mesh>
            <mesh position={[0, 0.54, -0.22]} castShadow>
              <dodecahedronGeometry args={[0.38, 1]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.95} />
            </mesh>
            {/* Dark face */}
            <group ref={headRef} position={[0, 0.62, 0.42]}>
              <mesh position={[0, 0, 0.1]} castShadow>
                <boxGeometry args={[0.26, 0.24, 0.32]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.14, 0.04]} castShadow>
                <dodecahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.95} />
              </mesh>
            </group>
            {/* 4 Legs */}
            <group ref={legFLRef} position={[-0.16, 0.28, 0.2]}>
              <mesh position={[0, -0.14, 0]} castShadow>
                <boxGeometry args={[0.1, 0.28, 0.1]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legFRRef} position={[0.16, 0.28, 0.2]}>
              <mesh position={[0, -0.14, 0]} castShadow>
                <boxGeometry args={[0.1, 0.28, 0.1]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBLRef} position={[-0.16, 0.28, -0.24]}>
              <mesh position={[0, -0.14, 0]} castShadow>
                <boxGeometry args={[0.1, 0.28, 0.1]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.16, 0.28, -0.24]}>
              <mesh position={[0, -0.14, 0]} castShadow>
                <boxGeometry args={[0.1, 0.28, 0.1]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );

      case 'cow':
        return (
          <group ref={bodyRef}>
            {/* Dairy Cow Torso */}
            <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.72, 0.6, 1.28]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
            </mesh>
            {/* Cream dairy patches */}
            <mesh position={[0.02, 0.74, 0.1]} castShadow>
              <boxGeometry args={[0.75, 0.42, 0.48]} />
              <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
            </mesh>
            {/* Companion Perched Hen on Back */}
            <group position={[0, 1.12, -0.2]}>
              <mesh castShadow>
                <dodecahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial color="#9D4437" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0.12, 0.12]} castShadow>
                <boxGeometry args={[0.1, 0.12, 0.12]} />
                <meshStandardMaterial color="#9D4437" roughness={0.8} />
              </mesh>
            </group>
            {/* Head with Horns */}
            <group ref={headRef} position={[0, 0.88, 0.64]}>
              <mesh position={[0, 0, 0.16]} castShadow>
                <boxGeometry args={[0.38, 0.36, 0.42]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
              <mesh position={[-0.22, 0.22, 0.1]} rotation={[0, 0, 0.5]} castShadow>
                <coneGeometry args={[0.045, 0.22, 6]} />
                <meshStandardMaterial color="#F2E9D8" roughness={0.5} />
              </mesh>
              <mesh position={[0.22, 0.22, 0.1]} rotation={[0, 0, -0.5]} castShadow>
                <coneGeometry args={[0.045, 0.22, 6]} />
                <meshStandardMaterial color="#F2E9D8" roughness={0.5} />
              </mesh>
            </group>
            {/* 4 Legs */}
            <group ref={legFLRef} position={[-0.24, 0.42, 0.44]}>
              <mesh position={[0, -0.21, 0]} castShadow>
                <boxGeometry args={[0.15, 0.42, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legFRRef} position={[0.24, 0.42, 0.44]}>
              <mesh position={[0, -0.21, 0]} castShadow>
                <boxGeometry args={[0.15, 0.42, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBLRef} position={[-0.24, 0.42, -0.44]}>
              <mesh position={[0, -0.21, 0]} castShadow>
                <boxGeometry args={[0.15, 0.42, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.24, 0.42, -0.44]}>
              <mesh position={[0, -0.21, 0]} castShadow>
                <boxGeometry args={[0.15, 0.42, 0.15]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );

      case 'human':
        return (
          <group ref={bodyRef}>
            {/* Coat / Torso */}
            <mesh position={[0, 0.98, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.52, 0.68, 0.34]} />
              <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
            </mesh>
            {/* Head & Hat */}
            <group ref={headRef} position={[0, 1.46, 0]}>
              <mesh castShadow>
                <boxGeometry args={[0.3, 0.32, 0.3]} />
                <meshStandardMaterial color="#DFB99B" roughness={0.75} />
              </mesh>
              {/* Brim Hat */}
              <mesh position={[0, 0.18, 0]} castShadow>
                <cylinderGeometry args={[0.28, 0.28, 0.05, 10]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.28, 0]} castShadow>
                <cylinderGeometry args={[0.18, 0.2, 0.18, 10]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.7} />
              </mesh>
            </group>
            {/* Arms */}
            <group ref={legFLRef} position={[-0.34, 1.22, 0]}>
              <mesh position={[0, -0.24, 0]} castShadow>
                <boxGeometry args={[0.14, 0.52, 0.14]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
            </group>
            <group ref={legFRRef} position={[0.34, 1.22, 0]}>
              <mesh position={[0, -0.24, 0]} castShadow>
                <boxGeometry args={[0.14, 0.52, 0.14]} />
                <meshStandardMaterial color={character.colorPrimary} roughness={0.8} />
              </mesh>
            </group>
            {/* Legs / Boots */}
            <group ref={legBLRef} position={[-0.14, 0.64, 0]}>
              <mesh position={[0, -0.32, 0]} castShadow>
                <boxGeometry args={[0.18, 0.64, 0.18]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
            <group ref={legBRRef} position={[0.14, 0.64, 0]}>
              <mesh position={[0, -0.32, 0]} castShadow>
                <boxGeometry args={[0.18, 0.64, 0.18]} />
                <meshStandardMaterial color={character.colorSecondary} roughness={0.85} />
              </mesh>
            </group>
          </group>
        );
    }
  };

  return (
    <group
      ref={rootRef}
      position={character.farmPosition}
      rotation={[0, character.defaultRotationY, 0]}
      scale={character.scale}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    >
      {/* Interactive ground ring indicator */}
      {(isSelected || isHovered) && (
        <mesh
          ref={ringRef}
          position={[0, 0.04, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.72, 0.92, 24]} />
          <meshBasicMaterial
            color={isSelected ? '#D5AA55' : character.colorAccent}
            transparent
            opacity={isSelected ? 0.95 : 0.65}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {renderSpeciesGeometry()}
    </group>
  );
};

