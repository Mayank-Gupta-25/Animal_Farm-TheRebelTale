import { FarmLocationData } from '@/types/story';

export const FARM_LOCATIONS: FarmLocationData[] = [
  {
    id: 'barn',
    name: 'The Big Barn',
    subtitle: 'Cradle of the Rebellion & The Tarred Wall',
    badge: 'Landmark 01',
    position: [-7.5, 0, -3.5],
    cameraPosition: [-3.2, 3.2, 2.8],
    cameraTarget: [-7.5, 1.4, -3.5],
    summary:
      'Here Old Major gathers the animals by lantern light to share his vision of freedom. Upon its end wall, the Seven Commandments of Animalism are inscribed in white paint—and later secretly rewritten in the dead of night.',
    narrativeRole:
      'Serves as the constitutional heart of the farm, transforming from a sanctuary of solidarity into a billboard of revised history.',
    keyEvents: [
      'Old Major delivers his revolutionary address and teaches "Beasts of England" (Ch. 1)',
      'Snowball paints the Seven Commandments on the tarred gable wall (Ch. 2)',
      'Squealer is discovered on a broken ladder beside a pot of white paint (Ch. 8)',
      'The seven laws are erased in favour of a single paradoxical maxim (Ch. 10)',
    ],
    associatedChapters: [1, 2, 5, 6, 8, 10],
    primaryRoute: '/story/chapter-1',
    primaryRouteLabel: 'Read Chapter 1: Old Major’s Speech',
    secondaryRoute: '/commandments',
    secondaryRouteLabel: 'Inspect the Seven Commandments Wall',
  },
  {
    id: 'farmhouse',
    name: 'The Farmhouse',
    subtitle: 'From Museum of Tyranny to Seat of Privilege',
    badge: 'Landmark 02',
    position: [7.8, 0, -4.2],
    cameraPosition: [3.4, 3.3, 2.2],
    cameraTarget: [7.8, 1.6, -4.2],
    summary:
      'Originally the home of Mr. Jones, the animals unanimously resolve after the Rebellion that no animal shall ever live within its walls. Gradually, Napoleon and the pigs claim its beds, dining room, whisky cellar, and wardrobes.',
    narrativeRole:
      'Embodies the corrupting pull of entrenched power as revolutionary leaders adopt the exact habits of the masters they overthrew.',
    keyEvents: [
      'Preserved as a public museum immediately after Jones is expelled (Ch. 2)',
      'Pigs quietly move into the residence for "quiet intellectual work" (Ch. 6)',
      'Napoleon dines from the Crown Derby service and discovers cases of whisky (Ch. 8)',
      'Pigs and neighboring human farmers toast together at the banquet table (Ch. 10)',
    ],
    associatedChapters: [2, 6, 8, 9, 10],
    primaryRoute: '/propaganda',
    primaryRouteLabel: 'Examine Privilege & Propaganda',
    secondaryRoute: '/story/chapter-6',
    secondaryRouteLabel: 'Read Chapter 6',
  },
  {
    id: 'windmill',
    name: 'Windmill Knoll',
    subtitle: 'Monument of Hope, Labour & Manipulation',
    badge: 'Landmark 03',
    position: [0.5, 1.6, -9.2],
    cameraPosition: [0.5, 4.4, -2.2],
    cameraTarget: [0.5, 3.2, -9.2],
    summary:
      'Perched on the highest rise of the pasture, the Windmill is conceived by Snowball to heat stalls and lighten labour. Under Napoleon, it becomes an endless project of backbreaking quarry work ultimately used for milling corn for profit.',
    narrativeRole:
      'Symbolizes the harnessing of idealistic collective sacrifice to sustain an authoritarian regime.',
    keyEvents: [
      'Snowball drafts blueprints on the incubator shed floor (Ch. 5)',
      'Boxer hauls limestone boulders up the slope in sixty-hour workweeks (Ch. 6)',
      'An autumn gale topples the first unfinished tower; Snowball is blamed (Ch. 6)',
      'Frederick’s men dynamite the rebuilt structure during the invasion (Ch. 8)',
    ],
    associatedChapters: [5, 6, 7, 8, 10],
    primaryRoute: '/windmill',
    primaryRouteLabel: 'Launch Interactive Windmill Simulator',
    secondaryRoute: '/story/chapter-5',
    secondaryRouteLabel: 'Read Chapter 5: The Windmill Debate',
  },
  {
    id: 'fields',
    name: 'The Harvest Fields',
    subtitle: 'The Pasture of Collective Toil',
    badge: 'Landmark 04',
    position: [-7.2, 0, 5.2],
    cameraPosition: [-2.6, 3.0, 9.2],
    cameraTarget: [-7.2, 0.6, 5.2],
    summary:
      'Stretching across the southern acreage, the hayfields witness the triumph of the first self-governed harvest—and later the exhausting starvation winters masked by Squealer’s triumphant production figures.',
    narrativeRole:
      'Contrasts the physical reality of working-class labour with the state’s fabricated statistics.',
    keyEvents: [
      'The animals complete the largest harvest the farm has ever seen (Ch. 3)',
      'Boxer adopts his personal motto: "I will work harder" (Ch. 3)',
      'Sand is poured into grain bins to conceal winter food shortages (Ch. 7)',
      'The promised retirement pasture in the corner beyond the orchard never materializes (Ch. 9)',
    ],
    associatedChapters: [3, 6, 7, 9],
    primaryRoute: '/story/chapter-3',
    primaryRouteLabel: 'Read Chapter 3: The New Society',
    secondaryRoute: '/timeline',
    secondaryRouteLabel: 'Explore Farm Timeline',
  },
  {
    id: 'gathering',
    name: 'Council Green & Flagpole',
    subtitle: 'Sunday Assemblies, Debates & Parades',
    badge: 'Landmark 05',
    position: [0, 0, 0.8],
    cameraPosition: [0, 2.8, 6.2],
    cameraTarget: [0, 1.0, 0.8],
    summary:
      'Beneath the green flag bearing the white hoof and horn, the animals assemble each Sunday morning to plan the week’s work and debate resolutions—until the dogs silence the floor and transform assemblies into military parades.',
    narrativeRole:
      'Charts the erosion of participatory democracy into ritualized obedience and fear.',
    keyEvents: [
      'Hoisting of the green Hoof and Horn banner after the Rebellion (Ch. 2)',
      'Fierce Sunday debates between Snowball and Napoleon (Ch. 5)',
      'Napoleon’s nine dogs charge into the clearing and abolish debates (Ch. 5)',
      'Forced confessions and spontaneous demonstrations under armed guard (Ch. 7–9)',
    ],
    associatedChapters: [2, 3, 5, 7, 9],
    primaryRoute: '/characters',
    primaryRouteLabel: 'Meet the Characters of Animal Farm',
    secondaryRoute: '/relationships',
    secondaryRouteLabel: 'View Character Relationship Graph',
  },
  {
    id: 'gate',
    name: 'The Farm Gate',
    subtitle: 'Boundary Between Manor Farm & The Human World',
    badge: 'Landmark 06',
    position: [0, 0, 8.8],
    cameraPosition: [0, 2.8, 14.2],
    cameraTarget: [0, 1.1, 8.8],
    summary:
      'The wooden entrance arch where "MANOR FARM" is painted over as "ANIMAL FARM." Through this gate Mr. Jones is driven out, human invaders attack twice, Mr. Whymper arrives to broker trade, and Boxer is carried away.',
    narrativeRole:
      'Marks the porous border between revolutionary isolation and compromise with external powers.',
    keyEvents: [
      'Mr. Jones and his four men are chased down the cart-track (Ch. 2)',
      'Snowball leads the ambush during the Battle of the Cowshed (Ch. 4)',
      'Benjamin reads the lettering on Alfred Simmonds’s horse-slaughterer van (Ch. 9)',
      'The name "Manor Farm" is officially restored by Napoleon (Ch. 10)',
    ],
    associatedChapters: [2, 4, 6, 8, 9, 10],
    primaryRoute: '/story/chapter-4',
    primaryRouteLabel: 'Read Chapter 4: Battle of the Cowshed',
    secondaryRoute: '/story/chapter-9',
    secondaryRouteLabel: 'Read Chapter 9: Boxer’s Fate',
  },
];

