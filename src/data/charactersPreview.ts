import { CharacterPreview } from '@/types/story';
import { CHARACTERS_DATA } from './charactersData';

export const CHARACTERS_PREVIEW: CharacterPreview[] = CHARACTERS_DATA.filter(
  (c) => c.category === 'main'
).map((c) => ({
  id: c.id,
  name: c.name,
  species: c.species,
  role: c.title,
  allegoryNote: c.symbolism,
  colorAccent: c.colorAccent,
  summary: c.introduction,
  traits: c.personality.slice(0, 3),
  keyChapters: c.chaptersAppearing,
}));
