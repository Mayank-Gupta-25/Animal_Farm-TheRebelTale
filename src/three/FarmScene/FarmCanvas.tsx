import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useLocation } from 'react-router-dom';
import { useStoryStore } from '@/store/useStoryStore';
import { FARM_ENVIRONMENT_PRESETS } from '@/data/farmStates';
import { SkyAndWeather } from '@/three/Environment/SkyAndWeather';
import { TerrainAndFoliage } from '@/three/Environment/TerrainAndFoliage';
import { AmbientAnimals } from '@/three/Environment/AmbientAnimals';
import { FarmLandmarks } from '@/three/Environment/FarmLandmarks';
import { FarmCharacters } from '@/three/Characters/FarmCharacters';
import { CameraRig } from '@/three/Animations/CameraRig';

export function FarmCanvas() {
  const location = useLocation();
  const isExploreRoute = location.pathname.startsWith('/explore');
  const {
    currentFarmState,
    qualityPreset,
    isReducedMotion,
    selectLocation,
    selectCharacter,
  } = useStoryStore();

  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }
  }, []);

  const preset =
    FARM_ENVIRONMENT_PRESETS[currentFarmState] ?? FARM_ENVIRONMENT_PRESETS.hope;

  const dpr: [number, number] =
    qualityPreset === 'low' ? [1, 1] : qualityPreset === 'medium' ? [1, 1.5] : [1, 2];

  if (!webglAvailable) {
    return (
      <div
        className="fixed inset-0 z-0 bg-gradient-to-b from-charcoal via-brown to-charcoal"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`fixed inset-0 z-0 transition-opacity duration-500 ${
        isExploreRoute
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-85'
      }`}
    >
      <Canvas
        shadows={qualityPreset !== 'low'}
        dpr={dpr}
        camera={{ position: [0, 10.5, 20.5], fov: 42, near: 0.5, far: 120 }}
        gl={{ antialias: qualityPreset !== 'low', powerPreference: 'high-performance' }}
        onPointerMissed={() => {
          if (isExploreRoute) {
            selectLocation(null);
            selectCharacter(null);
          }
        }}
      >
        <Suspense fallback={null}>
          <SkyAndWeather preset={preset} isReducedMotion={isReducedMotion} />
          <TerrainAndFoliage preset={preset} isReducedMotion={isReducedMotion} />
          <AmbientAnimals farmState={currentFarmState} isReducedMotion={isReducedMotion} />
          <FarmCharacters interactive={isExploreRoute} showBadges={isExploreRoute} />
          <FarmLandmarks
            preset={preset}
            isInteractive={isExploreRoute}
            isReducedMotion={isReducedMotion}
          />
          <CameraRig
            mode={isExploreRoute ? 'explore' : 'hero'}
            isReducedMotion={isReducedMotion}
          />
        </Suspense>
      </Canvas>

      {/* Subtle Editorial Vignette Overlay when not in full 3D Explore mode */}
      {!isExploreRoute && (
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal/95"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
