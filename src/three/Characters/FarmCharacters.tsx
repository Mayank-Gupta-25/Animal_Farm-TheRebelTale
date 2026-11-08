import React, { useMemo } from 'react';
import { Html } from '@react-three/drei';
import { CHARACTERS_DATA } from '@/data/charactersData';
import { CINEMATIC_EVENTS } from '@/data/cinematicEvents';
import { useStoryStore } from '@/store/useStoryStore';
import { CharacterRig } from './CharacterRig';

interface FarmCharactersProps {
  interactive?: boolean;
  showBadges?: boolean;
}

export const FarmCharacters: React.FC<FarmCharactersProps> = ({
  interactive = true,
  showBadges = false,
}) => {
  const currentChapterNumber = useStoryStore((s) => s.currentChapterNumber);
  const characterChapterFilter = useStoryStore((s) => s.characterChapterFilter);
  const selectedCharacterId = useStoryStore((s) => s.selectedCharacterId);
  const hoveredCharacterId = useStoryStore((s) => s.hoveredCharacterId);
  const activeCharacterAnim = useStoryStore((s) => s.activeCharacterAnim);
  const activeCinematicId = useStoryStore((s) => s.activeCinematicId);
  const isReducedMotion = useStoryStore((s) => s.isReducedMotion);
  const selectCharacter = useStoryStore((s) => s.selectCharacter);
  const setHoveredCharacter = useStoryStore((s) => s.setHoveredCharacter);

  const activeCinematic = useMemo(
    () => CINEMATIC_EVENTS.find((e) => e.id === activeCinematicId) ?? null,
    [activeCinematicId]
  );

  const visibleCharacters = useMemo(() => {
    if (characterChapterFilter !== null) {
      return CHARACTERS_DATA.filter((c) =>
        c.chaptersAppearing.includes(characterChapterFilter)
      );
    }
    return CHARACTERS_DATA;
  }, [characterChapterFilter]);

  return (
    <group>
      {visibleCharacters.map((character) => {
        const isSelected = selectedCharacterId === character.id;
        const isHovered = hoveredCharacterId === character.id;
        const isCinematicStar =
          activeCinematic?.focusCharacterIds.includes(character.id) ?? false;

        const animState = isSelected
          ? activeCharacterAnim
          : isHovered || isCinematicStar
          ? 'action'
          : 'idle';

        return (
          <group key={character.id}>
            <CharacterRig
              character={character}
              animState={animState}
              isSelected={isSelected || isCinematicStar}
              isHovered={isHovered}
              isReducedMotion={isReducedMotion}
              chapterNumber={currentChapterNumber}
              faceCameraOnSelect={true}
              onClick={(e) => {
                if (!interactive || activeCinematicId) return;
                e.stopPropagation();
                selectCharacter(isSelected ? null : character.id);
              }}
              onPointerOver={(e) => {
                if (!interactive || activeCinematicId) return;
                e.stopPropagation();
                setHoveredCharacter(character.id);
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={(e) => {
                if (!interactive || activeCinematicId) return;
                e.stopPropagation();
                setHoveredCharacter(null);
                document.body.style.cursor = 'auto';
              }}
            />

            {interactive &&
              !activeCinematicId &&
              (showBadges || isSelected || isHovered) && (
                <Html
                  position={[
                    character.farmPosition[0],
                    character.farmPosition[1] + 2.35 * character.scale,
                    character.farmPosition[2],
                  ]}
                  center
                  distanceFactor={26}
                  zIndexRange={[15, 0]}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectCharacter(isSelected ? null : character.id);
                    }}
                    className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-left shadow-lg transition-all duration-200 ${
                      isSelected
                        ? 'scale-105 border-gold bg-barn text-parchment ring-2 ring-gold/50'
                        : isHovered
                        ? 'scale-105 border-gold bg-charcoal/95 text-parchment'
                        : 'border-charcoal/25 bg-parchment/90 text-charcoal hover:border-barn hover:bg-parchment'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: character.colorAccent }}
                    />
                    <span className="font-serif text-[11px] font-bold leading-none">
                      {character.name}
                    </span>
                  </button>
                </Html>
              )}
          </group>
        );
      })}
    </group>
  );
};
