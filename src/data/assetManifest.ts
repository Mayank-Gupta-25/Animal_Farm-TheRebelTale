export interface AssetEntry {
  id: string;
  category: 'environment' | 'character' | 'prop';
  name: string;
  glbPath: string | null;
  proceduralFallback: string;
  license: string;
}

/**
 * Centralized 3D Asset Manifest (Section 16).
 * Every asset specifies a procedural Three.js builder fallback so the 3D scene
 * renders with 100% visual coherence and never leaves an empty canvas.
 */
export const ASSET_MANIFEST: Record<string, AssetEntry> = {
  barn: {
    id: 'barn',
    category: 'environment',
    name: 'The Big Barn (Gambrel Timber Structure)',
    glbPath: null,
    proceduralFallback: 'BarnModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  farmhouse: {
    id: 'farmhouse',
    category: 'environment',
    name: 'Manor Farmhouse (Two-Story Brick & Timber)',
    glbPath: null,
    proceduralFallback: 'FarmhouseModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  windmill: {
    id: 'windmill',
    category: 'environment',
    name: 'Windmill on the Knoll (Stone Tower & Rotating Sails)',
    glbPath: null,
    proceduralFallback: 'WindmillModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  fields: {
    id: 'fields',
    category: 'environment',
    name: 'Harvest Wheat Fields & Furrows',
    glbPath: null,
    proceduralFallback: 'FieldsModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  gathering: {
    id: 'gathering',
    category: 'environment',
    name: 'Council Green, Speaker Platform & Hoof-and-Horn Flag',
    glbPath: null,
    proceduralFallback: 'GatheringAreaModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  gate: {
    id: 'gate',
    category: 'environment',
    name: 'Manor / Animal Farm Entrance Gate & Fences',
    glbPath: null,
    proceduralFallback: 'FarmGateModel',
    license: 'Original Procedural Low-Poly Geometry (MIT)',
  },
  'character-boar': {
    id: 'character-boar',
    category: 'character',
    name: 'Articulated Low-Poly Boar Rig (Old Major, Napoleon, Snowball, Squealer)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:boar',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-horse': {
    id: 'character-horse',
    category: 'character',
    name: 'Articulated Low-Poly Equine Rig (Boxer, Clover, Mollie)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:horse',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-donkey': {
    id: 'character-donkey',
    category: 'character',
    name: 'Articulated Low-Poly Donkey Rig (Benjamin)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:donkey',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-raven': {
    id: 'character-raven',
    category: 'character',
    name: 'Articulated Low-Poly Raven Rig (Moses on Perch)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:raven',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-dog': {
    id: 'character-dog',
    category: 'character',
    name: 'Articulated Low-Poly Guard Dog Rig (Jessie, Bluebell & Guard Pack)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:dog',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-sheep': {
    id: 'character-sheep',
    category: 'character',
    name: 'Articulated Low-Poly Sheep Rig (Chanting Flock)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:sheep',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-cow': {
    id: 'character-cow',
    category: 'character',
    name: 'Articulated Low-Poly Dairy Cow Rig (Hens & Dairy Cows)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:cow',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
  'character-human': {
    id: 'character-human',
    category: 'character',
    name: 'Articulated Low-Poly Human Farmer Rig (Jones, Pilkington, Frederick, Whymper)',
    glbPath: null,
    proceduralFallback: 'CharacterRig:human',
    license: 'Original Procedural Articulated Geometry (MIT)',
  },
};
