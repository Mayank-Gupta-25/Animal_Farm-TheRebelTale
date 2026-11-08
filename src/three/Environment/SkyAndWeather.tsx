import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { FarmEnvironmentPreset } from '@/types/story';

interface SkyAndWeatherProps {
  preset: FarmEnvironmentPreset;
  isReducedMotion: boolean;
}

export function SkyAndWeather({ preset, isReducedMotion }: SkyAndWeatherProps) {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const fogRef = useRef<THREE.Fog>(null);
  const cloudsGroupRef = useRef<THREE.Group>(null);
  const birdsGroupRef = useRef<THREE.Group>(null);

  const targetSunColor = useMemo(() => new THREE.Color(preset.sunColor), [preset.sunColor]);
  const targetAmbientColor = useMemo(() => new THREE.Color(preset.ambientColor), [preset.ambientColor]);
  const targetFogColor = useMemo(() => new THREE.Color(preset.fogColor), [preset.fogColor]);

  const clouds = useMemo(
    () => [
      { pos: [-14, 13, -18] as [number, number, number], scale: 1.4, speed: 0.35 },
      { pos: [6, 15, -22] as [number, number, number], scale: 1.8, speed: 0.25 },
      { pos: [19, 12.5, -14] as [number, number, number], scale: 1.2, speed: 0.4 },
      { pos: [-6, 14, -8] as [number, number, number], scale: 1.1, speed: 0.3 },
    ],
    []
  );

  useFrame((state, delta) => {
    const lerpFactor = Math.min(1, delta * 2.5);

    if (sunLightRef.current) {
      sunLightRef.current.color.lerp(targetSunColor, lerpFactor);
      sunLightRef.current.intensity = THREE.MathUtils.lerp(
        sunLightRef.current.intensity,
        preset.sunIntensity,
        lerpFactor
      );
      sunLightRef.current.position.lerp(
        new THREE.Vector3(...preset.sunPosition),
        lerpFactor
      );
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.color.lerp(targetAmbientColor, lerpFactor);
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        preset.ambientIntensity,
        lerpFactor
      );
    }

    if (fogRef.current) {
      fogRef.current.color.lerp(targetFogColor, lerpFactor);
      fogRef.current.near = THREE.MathUtils.lerp(fogRef.current.near, preset.fogNear, lerpFactor);
      fogRef.current.far = THREE.MathUtils.lerp(fogRef.current.far, preset.fogFar, lerpFactor);
    }

    state.scene.background = fogRef.current ? fogRef.current.color : targetFogColor;

    if (isReducedMotion) return;

    // Gentle cloud drift
    if (cloudsGroupRef.current) {
      cloudsGroupRef.current.children.forEach((cloud, i) => {
        const cfg = clouds[i];
        if (!cfg) return;
        cloud.position.x += delta * cfg.speed;
        if (cloud.position.x > 28) {
          cloud.position.x = -28;
        }
      });
    }

    // Birds circling gently across the sky
    if (birdsGroupRef.current) {
      const t = state.clock.elapsedTime * 0.22;
      birdsGroupRef.current.position.x = Math.sin(t) * 14;
      birdsGroupRef.current.position.z = Math.cos(t) * 10 - 6;
      birdsGroupRef.current.rotation.y = t + Math.PI / 2;
    }
  });

  const particleColor =
    preset.weather === 'snow'
      ? '#FFFFFF'
      : preset.weather === 'storm'
        ? '#D97236'
        : '#F2E9D8';

  return (
    <>
      <fog ref={fogRef} attach="fog" args={[preset.fogColor, preset.fogNear, preset.fogFar]} />

      <ambientLight ref={ambientLightRef} intensity={preset.ambientIntensity} color={preset.ambientColor} />
      <hemisphereLight args={[preset.skyHorizonColor, preset.groundColor, 0.55]} />

      <directionalLight
        ref={sunLightRef}
        position={preset.sunPosition}
        intensity={preset.sunIntensity}
        color={preset.sunColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={55}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
      />

      {/* Low-poly drifting clouds */}
      <group ref={cloudsGroupRef}>
        {clouds.map((c, idx) => (
          <group key={idx} position={c.pos} scale={c.scale}>
            <mesh position={[0, 0, 0]}>
              <dodecahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial
                color={preset.skyHorizonColor}
                roughness={0.95}
                flatShading
                transparent
                opacity={0.75}
              />
            </mesh>
            <mesh position={[1.1, -0.15, 0.2]}>
              <dodecahedronGeometry args={[0.9, 0]} />
              <meshStandardMaterial
                color={preset.skyHorizonColor}
                roughness={0.95}
                flatShading
                transparent
                opacity={0.75}
              />
            </mesh>
            <mesh position={[-1.0, -0.2, -0.1]}>
              <dodecahedronGeometry args={[0.85, 0]} />
              <meshStandardMaterial
                color={preset.skyHorizonColor}
                roughness={0.95}
                flatShading
                transparent
                opacity={0.75}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Distant flock of birds */}
      <group ref={birdsGroupRef} position={[0, 10.5, -6]}>
        {[
          [0, 0, 0],
          [-0.8, 0.2, -0.6],
          [0.8, 0.15, -0.6],
          [-1.5, 0.35, -1.2],
        ].map((offset, idx) => (
          <mesh key={idx} position={offset as [number, number, number]} rotation={[0.2, 0, 0]}>
            <coneGeometry args={[0.18, 0.45, 3]} />
            <meshStandardMaterial color="#202421" roughness={0.8} flatShading />
          </mesh>
        ))}
      </group>

      {/* Atmospheric pollen / snow / ember particles */}
      {!isReducedMotion && (
        <Sparkles
          count={preset.weather === 'snow' ? 90 : 40}
          scale={[32, 12, 32]}
          position={[0, 5, 0]}
          size={preset.weather === 'snow' ? 2.4 : 1.4}
          speed={preset.weather === 'snow' ? 0.65 : 0.22}
          opacity={preset.weather === 'snow' ? 0.65 : 0.3}
          color={particleColor}
        />
      )}
    </>
  );
}

