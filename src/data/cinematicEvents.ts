import { CinematicEventData } from '@/types/story';

/**
 * 6 Skippable, Replayable 3D Cinematic Story Events (Section 8).
 * Each sequence choreographs the 3D camera, environmental state, and dramatic
 * stage props across 4 narrative beats (10–14 seconds total).
 */
export const CINEMATIC_EVENTS: CinematicEventData[] = [
  {
    id: 'old-major-speech',
    number: 1,
    title: 'Old Major’s Midnight Speech',
    subtitle: 'The Spark of Animalism in the Big Barn',
    chapterNumber: 1,
    farmState: 'hope',
    durationSeconds: 12,
    locationId: 'barn',
    summary:
      'Under a hanging barn lantern, the twelve-year-old prize boar Old Major diagnoses human tyranny and teaches the animals the revolutionary anthem Beasts of England.',
    historicalParallel:
      'Karl Marx and Vladimir Lenin formulating the foundational critique of capitalist/tsarist exploitation.',
    focusCharacterIds: ['old-major', 'boxer', 'clover', 'benjamin'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.28,
        speaker: 'Narrator',
        caption:
          'As Mr. Jones’s bedroom light goes out, the animals of Manor Farm creep silently into the lantern-lit Big Barn.',
        cameraPos: [-2.2, 4.8, 3.8],
        cameraTarget: [-7.5, 1.4, -3.5],
      },
      {
        progressStart: 0.28,
        progressEnd: 0.56,
        speaker: 'Old Major',
        caption:
          '“Man is the only real enemy we have. Remove Man from the scene, and the root cause of hunger and overwork is abolished for ever!”',
        cameraPos: [-3.6, 2.2, -0.4],
        cameraTarget: [-5.8, 1.1, -2.2],
      },
      {
        progressStart: 0.56,
        progressEnd: 0.82,
        speaker: 'Old Major',
        caption:
          '“Whatever goes upon two legs is an enemy. Whatever goes upon four legs, or has wings, is a friend. All animals are equal.”',
        cameraPos: [-4.8, 1.9, 0.2],
        cameraTarget: [-6.4, 1.2, -2.5],
      },
      {
        progressStart: 0.82,
        progressEnd: 1.0,
        speaker: 'All Animals',
        caption:
          'Old Major clears his throat and begins to sing Beasts of England—until every voice in the Big Barn joins in thunderous unison.',
        cameraPos: [-1.5, 4.2, 2.6],
        cameraTarget: [-7.5, 1.6, -3.5],
      },
    ],
  },
  {
    id: 'the-rebellion',
    number: 2,
    title: 'The Midsummer Rebellion',
    subtitle: 'Expulsion of Mr. Jones & Raising the Green Flag',
    chapterNumber: 2,
    farmState: 'rebellion',
    durationSeconds: 12,
    locationId: 'gate',
    summary:
      'Driven by thirty-six hours of starvation on Midsummer Eve, the animals break into the feed-shed, rout Mr. Jones and his men through the Farm Gate, burn the whips in a bonfire, and paint the Seven Commandments.',
    historicalParallel:
      'The 1917 Russian Revolution and abdication/overthrow of Tsar Nicholas II.',
    focusCharacterIds: ['snowball', 'napoleon', 'boxer', 'mr-jones'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.26,
        speaker: 'Narrator',
        caption:
          'Left unfed since Midsummer Eve, a cow horns open the door of the store-shed; Jones and his four men rush in with cart-whips.',
        cameraPos: [-3.0, 4.5, 4.5],
        cameraTarget: [-6.5, 1.2, -2.5],
      },
      {
        progressStart: 0.26,
        progressEnd: 0.54,
        speaker: 'Narrator',
        caption:
          'With one accord the starving animals turn upon their tormentors—driving Jones and his men headlong down the road and bolting the Five-Barred Gate!',
        cameraPos: [3.2, 3.4, 13.5],
        cameraTarget: [0, 1.2, 8.8],
      },
      {
        progressStart: 0.54,
        progressEnd: 0.78,
        speaker: 'Snowball & Boxer',
        caption:
          'A roaring bonfire in the yard consumes the nose-rings, dog-chains, whips, and Mollie’s scarlet ribbons.',
        cameraPos: [3.5, 3.2, 5.2],
        cameraTarget: [0, 0.9, 1.0],
      },
      {
        progressStart: 0.78,
        progressEnd: 1.0,
        speaker: 'Snowball',
        caption:
          'The green Hoof-and-Horn flag rises into the midsummer sky as the Seven Commandments are inscribed upon the Big Barn wall.',
        cameraPos: [-2.8, 3.6, 2.4],
        cameraTarget: [-5.8, 1.8, -2.5],
      },
    ],
  },
  {
    id: 'snowball-expulsion',
    number: 3,
    title: 'Snowball’s Expulsion',
    subtitle: 'The Coup of the Nine Brass-Collared Guard Dogs',
    chapterNumber: 5,
    farmState: 'authoritarianism',
    durationSeconds: 13,
    locationId: 'gathering',
    summary:
      'At the Sunday assembly vote on the Windmill, Napoleon utters a high-pitched whimper; nine enormous dogs burst into the barn and chase Snowball from Animal Farm forever.',
    historicalParallel:
      'Joseph Stalin’s ousting and exile of Leon Trotsky using the Soviet security apparatus.',
    focusCharacterIds: ['snowball', 'napoleon', 'dogs', 'squealer'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.27,
        speaker: 'Snowball',
        caption:
          'Snowball unrolls his chalk Windmill blueprints on the Council Green, painting a glowing vision of electric light and three-day workweeks.',
        cameraPos: [-2.6, 2.8, 4.8],
        cameraTarget: [-0.8, 1.1, 0.8],
      },
      {
        progressStart: 0.27,
        progressEnd: 0.52,
        speaker: 'Napoleon',
        caption:
          'Napoleon rises slowly, casts a sidelong glance across the assembly, and utters a high-pitched whimper never heard before.',
        cameraPos: [2.4, 2.2, 4.2],
        cameraTarget: [0.9, 1.0, 0.6],
      },
      {
        progressStart: 0.52,
        progressEnd: 0.8,
        speaker: 'Narrator',
        caption:
          'Nine enormous dogs wearing brass-studded collars burst into the yard with baying jaws—lunging straight at Snowball’s throat!',
        cameraPos: [3.8, 2.6, 6.8],
        cameraTarget: [0.6, 0.8, 3.5],
      },
      {
        progressStart: 0.8,
        progressEnd: 1.0,
        speaker: 'Napoleon & Squealer',
        caption:
          'Snowball slips through the perimeter hedge into exile; Napoleon abolishes Sunday debates and announces the pigs will decide all questions alone.',
        cameraPos: [0, 3.8, 12.8],
        cameraTarget: [0, 1.2, 6.5],
      },
    ],
  },
  {
    id: 'windmill-destruction',
    number: 4,
    title: 'Destruction of the Windmill',
    subtitle: 'Blasting Powder on the Limestone Knoll',
    chapterNumber: 8,
    farmState: 'destruction',
    durationSeconds: 13,
    locationId: 'windmill',
    summary:
      'After two years of back-breaking quarry labour to rebuild the Windmill with three-foot walls, Mr. Frederick’s invading force packs blasting powder into its base and blows the tower to fragments.',
    historicalParallel:
      'The devastation of Soviet industrial infrastructure during Operation Barbarossa (WWII).',
    focusCharacterIds: ['boxer', 'mr-frederick', 'napoleon', 'benjamin'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.28,
        speaker: 'Narrator',
        caption:
          'Completed at last after two years of exhausting quarry toil, the thick-walled Windmill crowns the limestone knoll.',
        cameraPos: [-4.5, 5.2, -3.5],
        cameraTarget: [0.5, 2.4, -9.2],
      },
      {
        progressStart: 0.28,
        progressEnd: 0.55,
        speaker: 'Benjamin',
        caption:
          'Frederick’s armed men seize the pasture; Benjamin nods toward the Windmill base: “Do you not see what they are doing? They are going to blow it up!”',
        cameraPos: [3.8, 3.6, -4.2],
        cameraTarget: [0.5, 1.4, -9.2],
      },
      {
        progressStart: 0.55,
        progressEnd: 0.8,
        speaker: 'Narrator',
        caption:
          'A deafening roar shakes the earth! A blinding flash and column of black smoke hurl the three-foot limestone boulders across the sky.',
        cameraPos: [0.2, 4.2, -2.5],
        cameraTarget: [0.5, 1.8, -9.2],
      },
      {
        progressStart: 0.8,
        progressEnd: 1.0,
        speaker: 'Boxer',
        caption:
          'When the smoke clears, the Windmill has ceased to exist—leaving only a smoking stump of rubble as Boxer limps bleeding across the field.',
        cameraPos: [-3.2, 3.5, -4.8],
        cameraTarget: [0.5, 1.1, -9.2],
      },
    ],
  },
  {
    id: 'boxer-betrayal',
    number: 5,
    title: 'Boxer’s Betrayal & The Knacker’s Van',
    subtitle: 'Sold for a Case of Whiskey',
    chapterNumber: 9,
    farmState: 'betrayal',
    durationSeconds: 14,
    locationId: 'gate',
    summary:
      'After Boxer’s lung collapses while hauling stone, Napoleon claims an ambulance will take him to the veterinary hospital—until Benjamin reads the knacker’s lettering on the departing van.',
    historicalParallel:
      'The betrayal and abandonment of the exhausted Stakhanovite working class by the totalitarian state.',
    focusCharacterIds: ['boxer', 'benjamin', 'clover', 'squealer'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.25,
        speaker: 'Clover & Benjamin',
        caption:
          'Lying weakened in his stall after collapsing at the quarry, Boxer whispers his dream of retiring to the corner of the big pasture.',
        cameraPos: [-0.8, 2.5, 5.2],
        cameraTarget: [-3.2, 1.0, 2.2],
      },
      {
        progressStart: 0.25,
        progressEnd: 0.52,
        speaker: 'Benjamin',
        caption:
          'At midday a closed wagon drawn by two horses halts by the gate; Benjamin gallops braying from the yard: “Fools! Do you not see what is written on that van?”',
        cameraPos: [-3.2, 2.8, 8.2],
        cameraTarget: [0, 1.2, 8.8],
      },
      {
        progressStart: 0.52,
        progressEnd: 0.78,
        speaker: 'Clover',
        caption:
          '“Alfred Simmonds, Horse Slaughterer and Glue Boiler, Willingdon!” Clover races down the lane crying: “Boxer! Get out quickly! They are taking you to your death!”',
        cameraPos: [2.8, 2.4, 12.2],
        cameraTarget: [0, 1.1, 8.8],
      },
      {
        progressStart: 0.78,
        progressEnd: 1.0,
        speaker: 'Narrator',
        caption:
          'Inside the van, Boxer’s once-mighty hoofs drum weakly against the doors—too frail to break free as the knacker’s wagon rolls beyond the bolted gate forever.',
        cameraPos: [0, 3.2, 14.5],
        cameraTarget: [0, 1.2, 9.2],
      },
    ],
  },
  {
    id: 'final-window-scene',
    number: 6,
    title: 'The Final Farmhouse Window Scene',
    subtitle: 'From Pig to Man, and from Man to Pig',
    chapterNumber: 10,
    farmState: 'transformation',
    durationSeconds: 14,
    locationId: 'farmhouse',
    summary:
      'Walking upright in Mr. Jones’s clothes and carrying whips, Napoleon and the pigs host Mr. Pilkington inside the glowing Farmhouse dining room until the animals outside can no longer distinguish pig from man.',
    historicalParallel:
      'The convergence of totalitarian bureaucracy and imperialist elites (Tehran Conference & post-war dictatorship).',
    focusCharacterIds: ['napoleon', 'mr-pilkington', 'clover', 'squealer'],
    beats: [
      {
        progressStart: 0.0,
        progressEnd: 0.25,
        speaker: 'Squealer & The Sheep',
        caption:
          'As the sheep bleat “Four legs good, two legs better!”, Napoleon emerges onto the gravel path walking upright on his hind legs with a whip in his trotter.',
        cameraPos: [1.5, 2.4, 3.2],
        cameraTarget: [0.9, 1.2, 0.6],
      },
      {
        progressStart: 0.25,
        progressEnd: 0.5,
        speaker: 'Benjamin & Clover',
        caption:
          'On the Big Barn’s tarred wall, a single Commandment remains: “ALL ANIMALS ARE EQUAL, BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS.”',
        cameraPos: [-3.2, 2.6, 1.2],
        cameraTarget: [-6.2, 1.5, -3.2],
      },
      {
        progressStart: 0.5,
        progressEnd: 0.76,
        speaker: 'Napoleon & Mr. Pilkington',
        caption:
          'Through the illuminated Farmhouse window, Napoleon and Pilkington clink beer mugs—announcing that the Hoof-and-Horn is abolished and the name “Manor Farm” is restored.',
        cameraPos: [3.4, 2.6, 1.5],
        cameraTarget: [7.8, 1.5, -4.2],
      },
      {
        progressStart: 0.76,
        progressEnd: 1.0,
        speaker: 'Narrator',
        caption:
          'When both players play the Ace of Spades simultaneously, an uproar erupts. The creatures outside look from pig to man, and from man to pig again—already it is impossible to say which is which.',
        cameraPos: [4.8, 2.1, -0.4],
        cameraTarget: [7.8, 1.4, -4.2],
      },
    ],
  },
];

