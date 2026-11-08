import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FarmEnvironmentPreset } from '@/types/story';
import { FARM_LOCATIONS } from '@/data/farmLocations';
import { LocationPin } from '@/three/Interactions/LocationPin';
import { useStoryStore } from '@/store/useStoryStore';

interface FarmLandmarksProps {
  preset: FarmEnvironmentPreset;
  isInteractive: boolean;
  isReducedMotion: boolean;
}

export function FarmLandmarks({
  preset,
  isInteractive,
  isReducedMotion,
}: FarmLandmarksProps) {
  const activeCinematicId = useStoryStore((s) => s.activeCinematicId);
  const windmillBladesRef = useRef<THREE.Group>(null);
  const secondWindmillBladesRef = useRef<THREE.Group>(null);
  const smokeGroupRef = useRef<THREE.Group>(null);
  const ruinSmokeGroupRef = useRef<THREE.Group>(null);
  const bonfireFlamesRef = useRef<THREE.Group>(null);
  const wheatGroupRef = useRef<THREE.Group>(null);
  const flagMeshRef = useRef<THREE.Mesh>(null);

  const byId = useMemo(
    () =>
      Object.fromEntries(FARM_LOCATIONS.map((loc) => [loc.id, loc])) as Record<
        string,
        (typeof FARM_LOCATIONS)[number]
      >,
    []
  );

  const showRebellionBonfire =
    preset.chapter === 2 || activeCinematicId === 'the-rebellion';
  const showKnackerVan =
    preset.chapter === 9 || activeCinematicId === 'boxer-betrayal';
  const showRuinedBlast =
    preset.windmillCondition === 'ruined' ||
    activeCinematicId === 'windmill-destruction';

  const wheatScaleY =
    preset.chapter === 3
      ? 1.28
      : preset.chapter === 7
      ? 0.38
      : preset.chapter >= 8
      ? 0.72
      : 1.0;

  useFrame((state, delta) => {
    if (isReducedMotion) return;
    const t = state.clock.elapsedTime;

    // 1. Rotate Windmill Blades continuously
    if (windmillBladesRef.current && !showRuinedBlast) {
      windmillBladesRef.current.rotation.z -= delta * preset.windmillSpeed;
    }

    if (secondWindmillBladesRef.current) {
      secondWindmillBladesRef.current.rotation.z -=
        delta * (preset.windmillSpeed * 1.25);
    }

    // 2. Farmhouse Chimney Smoke rising & fading
    if (smokeGroupRef.current) {
      smokeGroupRef.current.children.forEach((puff, idx) => {
        puff.position.y += delta * 0.55;
        puff.position.x = Math.sin(t * 1.2 + idx) * 0.18;
        const scale = 0.4 + (puff.position.y / 2.6) * 0.7;
        puff.scale.setScalar(scale);
        if (puff.position.y > 2.6) {
          puff.position.y = 0;
        }
      });
    }

    // 3. Ruined Windmill Blast Smoke (Chapter 8)
    if (ruinSmokeGroupRef.current) {
      ruinSmokeGroupRef.current.children.forEach((puff, idx) => {
        puff.position.y += delta * 0.85;
        puff.position.x = Math.cos(t * 1.8 + idx) * 0.35;
        const scale = 0.6 + (puff.position.y / 3.4) * 0.9;
        puff.scale.setScalar(scale);
        if (puff.position.y > 3.4) {
          puff.position.y = 0;
        }
      });
    }

    // 4. Rebellion Bonfire Flicker (Chapter 2)
    if (bonfireFlamesRef.current) {
      bonfireFlamesRef.current.children.forEach((flame, idx) => {
        flame.scale.y = 0.85 + Math.sin(t * 9 + idx * 2) * 0.28;
        flame.rotation.y = t * 1.5 + idx;
      });
    }

    // 5. Wheat stalks gently swaying in the Harvest Fields
    if (wheatGroupRef.current) {
      wheatGroupRef.current.children.forEach((row, idx) => {
        row.rotation.z = Math.sin(t * 1.5 + idx * 0.6) * 0.06;
      });
    }

    // 6. Animalism Green Flag waving at the Council Green
    if (flagMeshRef.current) {
      flagMeshRef.current.rotation.y = Math.sin(t * 2.4) * 0.12;
    }
  });

  return (
    <group>
      {/* 1. THE BIG BARN */}
      <LocationPin
        location={byId.barn}
        isInteractive={isInteractive}
        labelHeight={4.2}
        ringRadius={3.4}
      >
        <group rotation={[0, 0.45, 0]}>
          {/* Main Barn Body */}
          <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 2.7, 3.2]} />
            <meshStandardMaterial color="#9D4437" roughness={0.82} flatShading />
          </mesh>
          {/* Gambrel Roof Lower Slope */}
          <mesh position={[0, 3.1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <cylinderGeometry args={[1.6, 2.7, 1.1, 4]} />
            <meshStandardMaterial color="#302C27" roughness={0.88} flatShading />
          </mesh>
          {/* Gambrel Roof Peak */}
          <mesh position={[0, 3.85, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[1.6, 0.7, 4]} />
            <meshStandardMaterial
              color={preset.weather === 'snow' ? '#DCE3E8' : '#202421'}
              roughness={0.9}
              flatShading
            />
          </mesh>
          {/* White Timber Trim & Double Barn Doors */}
          <mesh position={[0, 0.95, 1.62]}>
            <boxGeometry args={[1.8, 1.9, 0.08]} />
            <meshStandardMaterial color="#F2E9D8" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.95, 1.66]}>
            <boxGeometry args={[1.6, 1.75, 0.06]} />
            <meshStandardMaterial color="#7A3227" roughness={0.85} />
          </mesh>

          {/* Tarred End Wall (Seven Commandments Wall) */}
          <mesh position={[2.12, 1.35, 0]}>
            <boxGeometry args={[0.06, 2.1, 2.4]} />
            <meshStandardMaterial color="#202421" roughness={0.9} />
          </mesh>

          {/* Dynamic Painted Commandments Lines on the Tarred Wall (Ch. 2–10) */}
          {preset.chapter >= 2 && preset.chapter < 10 && (
            <group position={[2.16, 2.05, 0]}>
              {Array.from({ length: preset.commandmentsCount }).map((_, idx) => (
                <mesh key={idx} position={[0, -idx * 0.22, 0]}>
                  <boxGeometry args={[0.02, 0.07, 1.85]} />
                  <meshBasicMaterial
                    color={
                      preset.chapter >= 6 && idx === preset.commandmentsCount - 1
                        ? '#D5AA55'
                        : '#F2E9D8'
                    }
                  />
                </mesh>
              ))}
            </group>
          )}

          {/* Chapter 10: Single Replaced Commandment ("SOME ANIMALS ARE MORE EQUAL") */}
          {preset.chapter === 10 && (
            <group position={[2.16, 1.5, 0]}>
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[0.02, 0.12, 1.9]} />
                <meshBasicMaterial color="#F2E9D8" />
              </mesh>
              <mesh position={[0, -0.14, 0]}>
                <boxGeometry args={[0.02, 0.12, 1.9]} />
                <meshBasicMaterial color="#9D4437" />
              </mesh>
            </group>
          )}

          {/* Chapter 8: Squealer's Broken Ladder & Spilled Paint Pot at Foot of Wall */}
          {preset.chapter === 8 && (
            <group position={[2.55, 0.06, 0.2]} rotation={[0, 0.3, 0]}>
              <mesh>
                <boxGeometry args={[0.35, 0.05, 1.4]} />
                <meshStandardMaterial color="#6E5338" roughness={0.85} />
              </mesh>
              <mesh position={[0.25, 0.08, 0.5]}>
                <cylinderGeometry args={[0.1, 0.1, 0.18, 8]} />
                <meshStandardMaterial color="#F2E9D8" />
              </mesh>
            </group>
          )}

          {/* Warm Barn Lantern */}
          <mesh position={[0, 2.25, 1.72]}>
            <sphereGeometry args={[0.14, 8, 8]} />
            <meshBasicMaterial color="#D5AA55" />
          </mesh>
          <pointLight
            position={[0, 2.2, 2.0]}
            intensity={preset.chapter === 1 ? 1.45 : 0.75}
            distance={7}
            color="#D5AA55"
          />
        </group>
      </LocationPin>

      {/* 2. THE FARMHOUSE */}
      <LocationPin
        location={byId.farmhouse}
        isInteractive={isInteractive}
        labelHeight={4.3}
        ringRadius={3.2}
      >
        <group rotation={[0, -0.5, 0]}>
          {/* Ground & Upper Floor */}
          <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.6, 3.0, 2.8]} />
            <meshStandardMaterial color="#D8CEBC" roughness={0.85} flatShading />
          </mesh>
          {/* Pitched Slate Roof */}
          <mesh position={[0, 3.55, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
            <coneGeometry args={[2.75, 1.3, 4]} />
            <meshStandardMaterial
              color={preset.weather === 'snow' ? '#DCE3E8' : '#302C27'}
              roughness={0.85}
              flatShading
            />
          </mesh>
          {/* Brick Chimney */}
          <mesh position={[1.1, 3.8, -0.5]} castShadow>
            <boxGeometry args={[0.45, 1.3, 0.45]} />
            <meshStandardMaterial color="#9D4437" roughness={0.9} />
          </mesh>
          {/* Rising Chimney Smoke Puffs */}
          <group ref={smokeGroupRef} position={[1.1, 4.5, -0.5]}>
            {[0, 0.85, 1.7].map((startY, idx) => (
              <mesh key={idx} position={[0, startY, 0]}>
                <dodecahedronGeometry args={[0.25, 0]} />
                <meshStandardMaterial
                  color="#D8CEBC"
                  transparent
                  opacity={preset.chapter >= 6 ? 0.75 : 0.35}
                  roughness={1}
                />
              </mesh>
            ))}
          </group>
          {/* Glowing Windows (reflecting the pigs' occupation & Chapter 10 banquet) */}
          {[
            [-0.85, 1.9, 1.42],
            [0.85, 1.9, 1.42],
            [-0.85, 0.85, 1.42],
            [0.85, 0.85, 1.42],
          ].map((wPos, idx) => (
            <mesh key={idx} position={wPos as [number, number, number]}>
              <boxGeometry args={[0.55, 0.65, 0.06]} />
              <meshStandardMaterial
                color={preset.farmhouseLightColor}
                emissive={preset.farmhouseLightColor}
                emissiveIntensity={
                  preset.chapter === 10
                    ? 1.5
                    : preset.chapter >= 6
                    ? 0.95
                    : 0.2
                }
              />
            </mesh>
          ))}
          {/* Chapter 10 Banquet Spill Light */}
          {preset.chapter >= 6 && (
            <pointLight
              position={[0, 1.4, 2.2]}
              intensity={preset.chapter === 10 ? 1.6 : 0.75}
              distance={6.5}
              color={preset.farmhouseLightColor}
            />
          )}
          {/* Front Porch Door */}
          <mesh position={[0, 0.75, 1.43]}>
            <boxGeometry args={[0.65, 1.4, 0.08]} />
            <meshStandardMaterial color="#302C27" roughness={0.85} />
          </mesh>
        </group>
      </LocationPin>

      {/* 3. THE WINDMILL ON THE KNOLL */}
      <LocationPin
        location={byId.windmill}
        isInteractive={isInteractive}
        labelHeight={5.6}
        ringRadius={3.3}
      >
        <group>
          {/* Elevated Stone Knoll */}
          <mesh position={[0, -0.8, 0]} receiveShadow>
            <cylinderGeometry args={[2.8, 4.4, 1.6, 10]} />
            <meshStandardMaterial color="#59564F" roughness={0.92} flatShading />
          </mesh>

          {/* Windmill Tower (Intact, Scaffolding, or Ruined Stump) */}
          <mesh
            position={[0, showRuinedBlast ? 0.75 : 1.85, 0]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry
              args={[
                showRuinedBlast ? 1.15 : 0.85,
                1.35,
                showRuinedBlast ? 1.5 : 3.7,
                8,
              ]}
            />
            <meshStandardMaterial
              color={
                preset.windmillCondition === 'blueprint' ? '#6D767D' : '#7C776E'
              }
              roughness={0.88}
              flatShading
              transparent={preset.windmillCondition === 'blueprint'}
              opacity={preset.windmillCondition === 'blueprint' ? 0.65 : 1}
            />
          </mesh>

          {/* Timber Scaffolding around Windmill during Construction (Chapters 5, 6, 7) */}
          {(preset.windmillCondition === 'building' ||
            preset.windmillCondition === 'active') && (
            <group position={[0, 1.6, 0]}>
              {[-1.1, 1.1].map((x) =>
                [-1.1, 1.1].map((z) => (
                  <mesh key={`${x}-${z}`} position={[x, 0, z]} castShadow>
                    <boxGeometry args={[0.09, 3.2, 0.09]} />
                    <meshStandardMaterial color="#6E5239" roughness={0.9} />
                  </mesh>
                ))
              )}
              <mesh position={[0, 0.4, 0]}>
                <boxGeometry args={[2.35, 0.08, 2.35]} />
                <meshStandardMaterial color="#6E5239" wireframe />
              </mesh>
            </group>
          )}

          {/* Ruined Windmill Blast Rubble & Rising Smoke (Chapter 8) */}
          {showRuinedBlast && (
            <>
              <group ref={ruinSmokeGroupRef} position={[0, 1.5, 0]}>
                {[0, 1.1, 2.2].map((startY, idx) => (
                  <mesh key={idx} position={[0, startY, 0]}>
                    <dodecahedronGeometry args={[0.45, 0]} />
                    <meshStandardMaterial
                      color="#2C2725"
                      transparent
                      opacity={0.7}
                      roughness={1}
                    />
                  </mesh>
                ))}
              </group>
              <pointLight
                position={[0, 1.6, 0]}
                intensity={1.5}
                distance={6}
                color="#D95B26"
              />
            </>
          )}

          {/* Cap & Rotating Blades (hidden when ruined in Ch. 8) */}
          {!showRuinedBlast && (
            <>
              <mesh position={[0, 4.1, 0]} castShadow>
                <coneGeometry args={[0.98, 0.95, 8]} />
                <meshStandardMaterial color="#9D4437" roughness={0.78} flatShading />
              </mesh>

              {/* Rotating 4-Blade Sails */}
              <group ref={windmillBladesRef} position={[0, 3.4, 0.98]}>
                <mesh>
                  <cylinderGeometry args={[0.18, 0.18, 0.3, 8]} />
                  <meshStandardMaterial color="#302C27" />
                </mesh>
                {[0, 1, 2, 3].map((idx) => (
                  <group key={idx} rotation={[0, 0, (Math.PI / 2) * idx]}>
                    <mesh position={[0, 1.35, 0]} castShadow>
                      <boxGeometry args={[0.12, 2.5, 0.08]} />
                      <meshStandardMaterial color="#302C27" roughness={0.85} />
                    </mesh>
                    <mesh position={[0.22, 1.45, 0]} castShadow>
                      <boxGeometry args={[0.36, 2.1, 0.03]} />
                      <meshStandardMaterial color="#F2E9D8" roughness={0.75} />
                    </mesh>
                  </group>
                ))}
              </group>
            </>
          )}

          {/* Chapter 10: Second Auxiliary Milling Tower on the Knoll */}
          {preset.chapter === 10 && (
            <group position={[2.25, 0, -0.6]} scale={0.62}>
              <mesh position={[0, 1.6, 0]} castShadow>
                <cylinderGeometry args={[0.75, 1.1, 3.2, 8]} />
                <meshStandardMaterial color="#6B675E" roughness={0.88} flatShading />
              </mesh>
              <mesh position={[0, 3.5, 0]} castShadow>
                <coneGeometry args={[0.85, 0.8, 8]} />
                <meshStandardMaterial color="#302C27" roughness={0.8} flatShading />
              </mesh>
              <group ref={secondWindmillBladesRef} position={[0, 2.9, 0.85]}>
                {[0, 1, 2, 3].map((idx) => (
                  <group key={idx} rotation={[0, 0, (Math.PI / 2) * idx]}>
                    <mesh position={[0, 1.1, 0]}>
                      <boxGeometry args={[0.12, 2.0, 0.06]} />
                      <meshStandardMaterial color="#F2E9D8" />
                    </mesh>
                  </group>
                ))}
              </group>
            </group>
          )}

          {/* Quarry Limestone Blocks at Base */}
          {[
            [-1.7, 0.25, 1.1],
            [1.6, 0.2, 0.9],
            [1.2, 0.22, 1.5],
            ...(showRuinedBlast || preset.chapter >= 6
              ? [
                  [-1.2, 0.28, -1.4],
                  [0.4, 0.3, 1.85],
                  [-0.6, 0.25, 1.7],
                ]
              : []),
          ].map((bPos, idx) => (
            <mesh key={idx} position={bPos as [number, number, number]} castShadow>
              <dodecahedronGeometry args={[0.35, 0]} />
              <meshStandardMaterial color="#9E978B" roughness={0.9} flatShading />
            </mesh>
          ))}
        </group>
      </LocationPin>

      {/* 4. THE HARVEST FIELDS */}
      <LocationPin
        location={byId.fields}
        isInteractive={isInteractive}
        labelHeight={2.5}
        ringRadius={3.4}
      >
        <group>
          {/* Tilled Farmland Plot */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
            <planeGeometry args={[5.4, 4.4]} />
            <meshStandardMaterial
              color={preset.weather === 'snow' ? '#8C969E' : '#4A3B2C'}
              roughness={0.96}
            />
          </mesh>

          {/* Swaying Golden Wheat Rows (scaled dynamically by Chapter state!) */}
          <group ref={wheatGroupRef} scale={[1, wheatScaleY, 1]}>
            {[-1.8, -0.9, 0, 0.9, 1.8].map((zOffset, rIdx) => (
              <group key={rIdx} position={[0, 0, zOffset]}>
                {[-2.0, -1.2, -0.4, 0.4, 1.2, 2.0].map((xOffset, cIdx) => (
                  <mesh
                    key={cIdx}
                    position={[xOffset, 0.45, 0]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.08, 0.14, 0.9, 5]} />
                    <meshStandardMaterial
                      color={preset.fieldColor}
                      roughness={0.85}
                      flatShading
                    />
                  </mesh>
                ))}
              </group>
            ))}
          </group>

          {/* Wooden Harvest Cart */}
          <group position={[2.6, 0.35, -1.4]} rotation={[0, -0.4, 0]}>
            <mesh position={[0, 0.2, 0]} castShadow>
              <boxGeometry args={[1.2, 0.45, 0.85]} />
              <meshStandardMaterial color="#6E4E37" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.0, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.32, 0.08, 10]} />
              <meshStandardMaterial color="#302C27" />
            </mesh>
            <mesh position={[0, 0.0, -0.46]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.32, 0.08, 10]} />
              <meshStandardMaterial color="#302C27" />
            </mesh>
          </group>
        </group>
      </LocationPin>

      {/* 5. ANIMAL GATHERING AREA / COUNCIL GREEN */}
      <LocationPin
        location={byId.gathering}
        isInteractive={isInteractive}
        labelHeight={4.2}
        ringRadius={2.8}
      >
        <group>
          {/* Stone & Timber Council Circle */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} receiveShadow>
            <circleGeometry args={[2.3, 24]} />
            <meshStandardMaterial color="#7D6B55" roughness={0.95} />
          </mesh>

          {/* Speaker Dais */}
          <mesh position={[0, 0.2, -0.8]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.4, 1.0]} />
            <meshStandardMaterial color="#5C4430" roughness={0.9} />
          </mesh>

          {/* Chapter 2 Rebellion Bonfire of Whips & Ribbons */}
          {showRebellionBonfire && (
            <group position={[0, 0.1, 0.1]}>
              <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.65, 12]} />
                <meshStandardMaterial color="#241C18" roughness={1} />
              </mesh>
              <group ref={bonfireFlamesRef}>
                <mesh position={[0, 0.35, 0]}>
                  <coneGeometry args={[0.36, 0.85, 6]} />
                  <meshBasicMaterial color="#E86F2C" />
                </mesh>
                <mesh position={[0.12, 0.28, 0.1]}>
                  <coneGeometry args={[0.24, 0.65, 5]} />
                  <meshBasicMaterial color="#F5C451" />
                </mesh>
              </group>
              <pointLight
                position={[0, 0.8, 0]}
                intensity={1.6}
                distance={6}
                color="#F59B42"
              />
            </group>
          )}

          {/* Chapter 4+: Mr. Jones's Captured Gun Mounted as Artillery at Flagstaff Base */}
          {preset.chapter >= 4 && (
            <group position={[-1.35, 0.18, -0.55]} rotation={[0, 0.4, 0]}>
              <mesh position={[0, 0.12, 0]} rotation={[-0.35, 0, 0]} castShadow>
                <cylinderGeometry args={[0.07, 0.1, 0.75, 8]} />
                <meshStandardMaterial color="#2A2E30" metalness={0.6} roughness={0.4} />
              </mesh>
              <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.16, 0.16, 0.06, 10]} />
                <meshStandardMaterial color="#4A3525" />
              </mesh>
              <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.16, 0.16, 0.06, 10]} />
                <meshStandardMaterial color="#4A3525" />
              </mesh>
            </group>
          )}

          {/* Chapter 5–9: Old Major's Skull Mounted on a Post Beside the Flagstaff */}
          {preset.chapter >= 5 && preset.chapter <= 9 && (
            <group position={[-0.65, 0, -1.1]}>
              <mesh position={[0, 0.35, 0]} castShadow>
                <cylinderGeometry args={[0.05, 0.06, 0.7, 6]} />
                <meshStandardMaterial color="#4A3525" />
              </mesh>
              <mesh position={[0, 0.75, 0]} castShadow>
                <dodecahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial color="#EAE2D3" roughness={0.6} />
              </mesh>
            </group>
          )}

          {/* Semicircle of Hay Bales for the Assembly */}
          {[
            [-1.3, 0.2, 0.6],
            [-0.5, 0.2, 1.1],
            [0.5, 0.2, 1.1],
            [1.3, 0.2, 0.6],
          ].map((bPos, idx) => (
            <mesh key={idx} position={bPos as [number, number, number]} castShadow>
              <boxGeometry args={[0.55, 0.35, 0.38]} />
              <meshStandardMaterial color="#D5AA55" roughness={0.9} />
            </mesh>
          ))}

          {/* Flagpole & Waving Green Flag of Animalism */}
          <mesh position={[-0.95, 1.9, -0.8]} castShadow>
            <cylinderGeometry args={[0.05, 0.07, 3.8, 8]} />
            <meshStandardMaterial color="#F2E9D8" roughness={0.6} />
          </mesh>
          {preset.chapter >= 2 && (
            <mesh
              ref={flagMeshRef}
              position={[-0.35, 3.35, -0.8]}
              castShadow
            >
              <boxGeometry args={[1.15, 0.7, 0.04]} />
              <meshStandardMaterial color="#294B35" roughness={0.75} />
            </mesh>
          )}
          {/* White Hoof & Horn Emblem (present in Ch. 2–9, removed in Ch. 10!) */}
          {preset.flagHasEmblem && (
            <mesh position={[-0.35, 3.35, -0.77]}>
              <ringGeometry args={[0.12, 0.2, 12]} />
              <meshBasicMaterial color="#F2E9D8" side={THREE.DoubleSide} />
            </mesh>
          )}
        </group>
      </LocationPin>

      {/* 6. THE FARM GATE & PERIMETER FENCE */}
      <LocationPin
        location={byId.gate}
        isInteractive={isInteractive}
        labelHeight={3.4}
        ringRadius={2.6}
      >
        <group>
          {/* Left & Right Stone/Timber Gateposts */}
          <mesh position={[-1.35, 1.1, 0]} castShadow>
            <boxGeometry args={[0.35, 2.2, 0.35]} />
            <meshStandardMaterial color="#4A3728" roughness={0.9} />
          </mesh>
          <mesh position={[1.35, 1.1, 0]} castShadow>
            <boxGeometry args={[0.35, 2.2, 0.35]} />
            <meshStandardMaterial color="#4A3728" roughness={0.9} />
          </mesh>

          {/* Overhead Arch Signboard ("ANIMAL FARM" vs "MANOR FARM") */}
          <mesh position={[0, 2.15, 0]} castShadow>
            <boxGeometry args={[3.2, 0.48, 0.22]} />
            <meshStandardMaterial
              color={
                preset.gateSignText === 'MANOR FARM' ? '#302C27' : '#294B35'
              }
              roughness={0.85}
            />
          </mesh>

          {/* Chapter 9 / Boxer Betrayal: Alfred Simmonds's Knacker's Van at the Gate */}
          {showKnackerVan && (
            <group position={[0, 0.52, 1.35]}>
              {/* Closed Dark Slaughterer Wagon Body */}
              <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 1.15, 2.3]} />
                <meshStandardMaterial color="#241917" roughness={0.8} />
              </mesh>
              {/* Crimson Signboard Trim ("ALFRED SIMMONDS, HORSE SLAUGHTERER") */}
              <mesh position={[0.79, 0.48, 0]}>
                <boxGeometry args={[0.02, 0.32, 1.85]} />
                <meshBasicMaterial color="#9D4437" />
              </mesh>
              <mesh position={[-0.79, 0.48, 0]}>
                <boxGeometry args={[0.02, 0.32, 1.85]} />
                <meshBasicMaterial color="#9D4437" />
              </mesh>
              {/* 4 Wagon Wheels */}
              {[
                [-0.82, -0.15, 0.7],
                [0.82, -0.15, 0.7],
                [-0.82, -0.15, -0.7],
                [0.82, -0.15, -0.7],
              ].map((wPos, idx) => (
                <mesh
                  key={idx}
                  position={wPos as [number, number, number]}
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.36, 0.36, 0.1, 12]} />
                  <meshStandardMaterial color="#D5AA55" roughness={0.7} />
                </mesh>
              ))}
            </group>
          )}

          {/* Flanking Wooden Perimeter Fences */}
          {[-4.2, -2.8, 2.8, 4.2].map((xOffset, idx) => (
            <group key={idx} position={[xOffset, 0, 0]}>
              <mesh position={[0, 0.55, 0]} castShadow>
                <boxGeometry args={[1.4, 0.12, 0.08]} />
                <meshStandardMaterial color="#5C4430" roughness={0.9} />
              </mesh>
              <mesh position={[0, 0.28, 0]} castShadow>
                <boxGeometry args={[1.4, 0.12, 0.08]} />
                <meshStandardMaterial color="#5C4430" roughness={0.9} />
              </mesh>
              <mesh position={[0.65, 0.45, 0]} castShadow>
                <boxGeometry args={[0.14, 0.9, 0.14]} />
                <meshStandardMaterial color="#4A3728" roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      </LocationPin>
    </group>
  );
}
