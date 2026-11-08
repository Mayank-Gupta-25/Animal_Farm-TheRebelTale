import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import gsap from 'gsap';
import { FARM_LOCATIONS } from '@/data/farmLocations';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { useStoryStore } from '@/store/useStoryStore';
import { cinematicPlayback, resetCinematicPlayback } from '@/utils/cinematicPlayback';

interface CameraRigProps {
  mode: 'hero' | 'explore';
  isReducedMotion: boolean;
}

const OVERVIEW_POS: [number, number, number] = [0, 10.5, 20.5];
const OVERVIEW_TARGET: [number, number, number] = [0, 0.8, -1.5];

export function CameraRig({ mode, isReducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const selectedLocationId = useStoryStore((state) => state.selectedLocationId);
  const selectedCharacterId = useStoryStore((state) => state.selectedCharacterId);
  const activeCinematicId = useStoryStore((state) => state.activeCinematicId);
  const lookAtTarget = useRef(new THREE.Vector3(...OVERVIEW_TARGET));

  // Reset cinematic playback clock whenever a new cinematic is started
  useEffect(() => {
    if (activeCinematicId) {
      resetCinematicPlayback();
      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(lookAtTarget.current);
    }
  }, [activeCinematicId, camera]);

  // Animate camera smoothly with GSAP when mode, selectedLocationId, or selectedCharacterId changes
  useEffect(() => {
    if (activeCinematicId) return;

    const selectedLoc = FARM_LOCATIONS.find((l) => l.id === selectedLocationId);
    const selectedChar = CHARACTERS_DATA.find((c) => c.id === selectedCharacterId);

    let destPos: [number, number, number] = OVERVIEW_POS;
    let destTarget: [number, number, number] = OVERVIEW_TARGET;

    if (mode === 'explore') {
      if (selectedChar) {
        destPos = selectedChar.cameraPosition;
        destTarget = selectedChar.cameraTarget;
      } else if (selectedLoc) {
        destPos = selectedLoc.cameraPosition;
        destTarget = selectedLoc.cameraTarget;
      }
    }

    const duration = isReducedMotion ? 0.1 : 1.25;

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(lookAtTarget.current);

    gsap.to(camera.position, {
      x: destPos[0],
      y: destPos[1],
      z: destPos[2],
      duration,
      ease: 'power3.inOut',
    });

    gsap.to(lookAtTarget.current, {
      x: destTarget[0],
      y: destTarget[1],
      z: destTarget[2],
      duration,
      ease: 'power3.inOut',
      onUpdate: () => {
        if (controlsRef.current) {
          controlsRef.current.target.copy(lookAtTarget.current);
          controlsRef.current.update();
        } else {
          camera.lookAt(lookAtTarget.current);
        }
      },
    });
  }, [
    mode,
    selectedLocationId,
    selectedCharacterId,
    activeCinematicId,
    camera,
    isReducedMotion,
  ]);

  useFrame((state, delta) => {
    // 1. Choreographed 3D Cinematic Sequence Playback
    if (activeCinematicId) {
      const event = CINEMATIC_EVENTS.find((e) => e.id === activeCinematicId);
      if (event) {
        if (cinematicPlayback.isPlaying) {
          cinematicPlayback.progress = Math.min(
            1,
            cinematicPlayback.progress + delta / event.durationSeconds
          );
          if (cinematicPlayback.progress >= 1) {
            cinematicPlayback.isPlaying = false;
          }
        }

        const p = cinematicPlayback.progress;
        const activeBeat =
          event.beats.find((b) => p >= b.progressStart && p <= b.progressEnd) ??
          event.beats[event.beats.length - 1];

        const beatSpan = Math.max(
          0.01,
          activeBeat.progressEnd - activeBeat.progressStart
        );
        const localT = Math.min(
          1,
          Math.max(0, (p - activeBeat.progressStart) / beatSpan)
        );

        // Add subtle cinematic camera drift across each beat
        const driftX = isReducedMotion ? 0 : Math.sin(localT * Math.PI) * 0.65;
        const driftY = isReducedMotion ? 0 : Math.sin(localT * Math.PI) * 0.25;

        const targetPos = new THREE.Vector3(
          activeBeat.cameraPos[0] + driftX,
          activeBeat.cameraPos[1] + driftY,
          activeBeat.cameraPos[2]
        );
        const targetLook = new THREE.Vector3(...activeBeat.cameraTarget);

        const lerpSpeed = isReducedMotion ? 1 : Math.min(1, delta * 3.2);
        camera.position.lerp(targetPos, lerpSpeed);
        lookAtTarget.current.lerp(targetLook, lerpSpeed);

        if (controlsRef.current) {
          controlsRef.current.target.copy(lookAtTarget.current);
          controlsRef.current.update();
        } else {
          camera.lookAt(lookAtTarget.current);
        }
      }
      return;
    }

    // 2. Subtle pointer & scroll parallax in Homepage Hero mode
    if (mode !== 'hero' || isReducedMotion) return;

    const pointerX = state.pointer.x * 1.6;
    const pointerY = state.pointer.y * 0.75;
    const scrollProgress =
      typeof window !== 'undefined'
        ? Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 2.5))
        : 0;

    const targetX = OVERVIEW_POS[0] + pointerX;
    const targetY = OVERVIEW_POS[1] + pointerY - scrollProgress * 2.5;
    const targetZ = OVERVIEW_POS[2] - scrollProgress * 5.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, delta * 2.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, delta * 2.2);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, delta * 2.2);
    camera.lookAt(lookAtTarget.current);
  });

  if (mode === 'explore') {
    return (
      <OrbitControls
        ref={controlsRef}
        enabled={!activeCinematicId}
        enableDamping
        dampingFactor={0.06}
        maxPolarAngle={Math.PI / 2 - 0.06}
        minPolarAngle={0.2}
        minDistance={3}
        maxDistance={32}
        enablePan={true}
      />
    );
  }

  return null;
}
