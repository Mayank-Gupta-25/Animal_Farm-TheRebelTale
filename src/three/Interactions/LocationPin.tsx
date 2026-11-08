import React, { useRef } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { FarmLocationData } from '@/types/story';
import { useStoryStore } from '@/store/useStoryStore';

interface LocationPinProps {
  location: FarmLocationData;
  isInteractive: boolean;
  labelHeight?: number;
  ringRadius?: number;
  children: React.ReactNode;
}

export function LocationPin({
  location,
  isInteractive,
  labelHeight = 3.2,
  ringRadius = 2.6,
  children,
}: LocationPinProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const {
    selectedLocationId,
    hoveredLocationId,
    selectLocation,
    setHoveredLocation,
  } = useStoryStore();

  const isSelected = selectedLocationId === location.id;
  const isHovered = hoveredLocationId === location.id;
  const isHighlighted = isSelected || isHovered;

  useFrame((state) => {
    if (ringRef.current && isHighlighted) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.05;
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!isInteractive) return;
    e.stopPropagation();
    setHoveredLocation(location.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!isInteractive) return;
    e.stopPropagation();
    if (hoveredLocationId === location.id) {
      setHoveredLocation(null);
    }
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!isInteractive) return;
    e.stopPropagation();
    selectLocation(location.id);
  };

  return (
    <group
      position={location.position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children}

      {/* Ground Highlight Ring */}
      {isInteractive && (
        <mesh
          ref={ringRef}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.05, 0]}
        >
          <ringGeometry args={[ringRadius * 0.86, ringRadius, 32]} />
          <meshBasicMaterial
            color={isSelected ? '#D5AA55' : '#F2E9D8'}
            transparent
            opacity={isSelected ? 0.85 : isHovered ? 0.55 : 0.14}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Floating Editorial Marker Pin in Interactive Mode */}
      {isInteractive && (
        <Html
          position={[0, labelHeight, 0]}
          center
          distanceFactor={20}
          zIndexRange={[10, 0]}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              selectLocation(location.id);
            }}
            onMouseEnter={() => setHoveredLocation(location.id)}
            onMouseLeave={() => setHoveredLocation(null)}
            className={`group flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-sans font-medium tracking-wide transition-all duration-200 whitespace-nowrap shadow-lg border ${
              isSelected
                ? 'bg-gold text-charcoal border-parchment scale-110 font-semibold'
                : isHovered
                  ? 'bg-barn text-parchment border-gold scale-105'
                  : 'bg-charcoal/90 text-parchment border-parchment/30 hover:border-gold'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isSelected ? 'bg-charcoal' : 'bg-gold'
              }`}
            />
            <span>{location.name}</span>
          </button>
        </Html>
      )}
    </group>
  );
}

