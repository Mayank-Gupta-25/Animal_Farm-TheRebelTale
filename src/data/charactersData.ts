import { CharacterProfileData } from '@/types/story';

export const CHARACTERS_DATA: CharacterProfileData[] = [
  // =========================================================================
  // MAIN CHARACTERS (8)
  // =========================================================================
  {
    id: 'old-major',
    name: 'Old Major',
    title: 'The Prize Middle White Boar ("Willingdon Beauty")',
    category: 'main',
    species: 'Middle White Boar',
    speciesType: 'boar',
    faction: 'vanguard',
    colorPrimary: '#D8CEBC',
    colorSecondary: '#B8AC96',
    colorAccent: '#D5AA55',
    scale: 1.18,
    farmPosition: [-5.6, 0, -2.0],
    defaultRotationY: 0.65,
    cameraPosition: [-3.4, 1.8, 0.4],
    cameraTarget: [-5.6, 0.65, -2.0],
    signatureQuote:
      'Man is the only creature that consumes without producing... Remove Man from the scene, and the root cause of hunger and overwork is abolished for ever.',
    introduction:
      'Twelve years old, stout, and majestic with uncut tushes, Old Major is universally revered on Manor Farm. On a spring night after Mr. Jones falls into a drunken sleep, he summons the animals to the Big Barn to impart the wisdom of his long life and the revolutionary song "Beasts of England."',
    personality: ['Wise', 'Benevolent', 'Authoritative', 'Visionary', 'Eloquent'],
    roleInNovel:
      'Philosophical founder of Animalism whose midnight speech diagnoses human exploitation and inspires the Rebellion, though he dies peacefully three nights later before witnessing its outcome.',
    importantEvents: [
      'Convenes the secret midnight assembly in the Big Barn (Chapter 1)',
      'Proposes the democratic vote declaring wild rats to be comrades (Chapter 1)',
      'Establishes the foundational prohibitions against adopting human vices (Chapter 1)',
      'Teaches the animals the revolutionary anthem "Beasts of England" (Chapter 1)',
      'Dies peacefully in his sleep and is buried at the foot of the orchard (Chapter 2)',
      'His skull is later disinterred for Sunday parades before being buried again in Chapter 10',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Ideological Successor & Subverter',
        description:
          'Napoleon claims Old Major’s mantle while systematically violating every warning Major gave against adopting human habits.',
      },
      {
        targetId: 'snowball',
        targetName: 'Snowball',
        relation: 'Theoretical Disciple',
        description:
          'Snowball codifies Major’s speech into the Seven Commandments and attempts to modernize the farm.',
      },
      {
        targetId: 'boxer',
        targetName: 'Boxer & Clover',
        relation: 'Devoted Listeners',
        description:
          'The two cart-horses absorb Major’s vision of brotherhood and carry its hope in their hearts.',
      },
    ],
    characterDevelopment:
      'Though Old Major appears alive only in Chapter 1, his memory evolves across the novel: first as a living prophet of liberation, then as a state relic whose bleached skull is saluted beside Jones’s gun in Chapter 5, and finally as an inconvenient memory buried by Napoleon in Chapter 10.',
    symbolism:
      'Represents the original philosophical architects of revolutionary socialism (such as Karl Marx and early revolutionary thinkers) whose utopian critique of exploitation is later weaponized by totalitarian successors.',
    chaptersAppearing: [1, 2, 5, 10],
    animations: [
      { id: 'idle', label: 'Calm Presence', description: 'Steady breathing and wise gaze across the barn.' },
      { id: 'action', label: 'Address the Assembly', description: 'Raises his head and gestures with his trotter while delivering his speech.' },
      { id: 'walk', label: 'Slow Dignified Walk', description: 'Deliberate, measured gait of an elderly boar.' },
      { id: 'secondary', label: 'Lead Beasts of England', description: 'Rhythmic head movement in time with the revolutionary anthem.' },
    ],
  },
  {
    id: 'napoleon',
    name: 'Napoleon',
    title: 'The Berkshire Boar · "Leader, Comrade Napoleon"',
    category: 'main',
    species: 'Berkshire Boar',
    speciesType: 'boar',
    faction: 'vanguard',
    colorPrimary: '#3D322C',
    colorSecondary: '#202421',
    colorAccent: '#9D4437',
    scale: 1.22,
    farmPosition: [5.4, 0, -2.4],
    defaultRotationY: -0.55,
    cameraPosition: [3.2, 1.9, 0.5],
    cameraTarget: [5.4, 0.75, -2.4],
    signatureQuote:
      'Henceforward the farm was to be known as "The Manor Farm"—which, he believed, was its correct and original name.',
    introduction:
      'The only Berkshire boar on the farm: large, fierce-looking, and not much of a talker, but with an unmistakable reputation for getting his own way. While Snowball debates in public, Napoleon quietly rears nine puppies in the harness-room loft to seize absolute power.',
    personality: ['Calculating', 'Commanding', 'Secretive', 'Ruthless', 'Opportunistic'],
    roleInNovel:
      'Primary antagonist of the post-rebellion era who transforms Animal Farm from a cooperative republic into a personal dictatorship backed by guard dogs and propaganda.',
    importantEvents: [
      'Places himself in front of the five buckets of milk on the first day of freedom (Chapter 2)',
      'Secretly takes Jessie and Bluebell’s nine weaned puppies into the loft (Chapter 3)',
      'Unleashes his brass-collared dogs to expel Snowball and abolishes Sunday debates (Chapter 5)',
      'Appropriates the Windmill plan, opens trade through Mr. Whymper, and moves into the Farmhouse (Chapter 6)',
      'Stages the bloody purge and forced confessions in the farmyard (Chapter 7)',
      'Sells timber to Frederick for forged banknotes and narrowly survives the Battle of the Windmill (Chapter 8)',
      'Sends the collapsed Boxer to the horse-slaughterer in exchange for whisky money (Chapter 9)',
      'Walks upright carrying a whip, wears Jones’s clothes, and dines with Mr. Pilkington (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'snowball',
        targetName: 'Snowball',
        relation: 'Political Rival & Scapegoat',
        description:
          'Opposes Snowball at every turn, expels him by force, and blames him for every subsequent hardship on the farm.',
      },
      {
        targetId: 'squealer',
        targetName: 'Squealer',
        relation: 'Chief Mouthpiece',
        description:
          'Relies on Squealer to rewrite the Seven Commandments and persuade the animals that rations have risen.',
      },
      {
        targetId: 'dogs',
        targetName: 'The Nine Guard Dogs',
        relation: 'Private Enforcers',
        description:
          'Trains the dogs from infancy so they wag their tails to him just as Jones’s dogs once did to their human master.',
      },
      {
        targetId: 'boxer',
        targetName: 'Boxer',
        relation: 'Exploited Devotee',
        description:
          'Harnesses Boxer’s blind loyalty ("Napoleon is always right") until Boxer’s lungs fail, then sells him to the knacker.',
      },
    ],
    characterDevelopment:
      'Progresses from a taciturn co-leader of the Rebellion into a reclusive autocrat surrounded by dogs and a black cockerel trumpeter, culminating in his literal and moral transformation into a human master walking on two legs.',
    symbolism:
      'Embodies Joseph Stalin and the archetype of the totalitarian dictator who hijacks a popular revolution through secret police, purges, and a cult of personality.',
    chaptersAppearing: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Stern Survey', description: 'Heavy, commanding stance surveying the pasture.' },
      { id: 'action', label: 'Authoritarian Decree', description: 'Sharp sidelong look and commanding gesture summoning the dogs.' },
      { id: 'walk', label: 'Processional March', description: 'Slow, deliberate ceremonial stride.' },
      { id: 'secondary', label: 'Chapter 10 Upright Stance', description: 'Rears onto hind legs carrying a whip like a human master.' },
    ],
  },
  {
    id: 'snowball',
    name: 'Snowball',
    title: 'Architect of the Windmill & Commander at the Cowshed',
    category: 'main',
    species: 'Vivacious White Boar',
    speciesType: 'boar',
    faction: 'vanguard',
    colorPrimary: '#F2E9D8',
    colorSecondary: '#E2D4BE',
    colorAccent: '#294B35',
    scale: 1.08,
    farmPosition: [-1.2, 0, -4.6],
    defaultRotationY: 0.35,
    cameraPosition: [-1.2, 1.8, -1.5],
    cameraTarget: [-1.2, 0.65, -4.6],
    signatureQuote:
      'Vote for Snowball and the three-day week! Electricity shall operate our ploughs, chaff-cutters, and light every stall!',
    introduction:
      'A vivacious, inventive young boar who is quicker in speech and more imaginative than Napoleon. Snowball paints the Seven Commandments on the barn wall, organizes the Animal Committees, leads the victorious defense at the Battle of the Cowshed, and drafts the chalk blueprints for the Windmill.',
    personality: ['Inventive', 'Energetic', 'Eloquent', 'Idealistic', 'Courageous'],
    roleInNovel:
      'The visionary organizer and military strategist of the early republic whose expulsion in Chapter 5 marks the death of debate—and who thereafter serves as the regime’s invisible scapegoat.',
    importantEvents: [
      'Paints out "MANOR FARM" on the gate and inscribes the Seven Commandments (Chapter 2)',
      'Establishes reading classes, Animal Committees, and the maxim "Four legs good, two legs bad" (Chapter 3)',
      'Studies Julius Caesar’s campaigns and leads the ambush at the Battle of the Cowshed, taking buckshot along his back (Chapter 4)',
      'Drafts the Windmill blueprints on the incubator shed floor and wins the Sunday debate with his oratory (Chapter 5)',
      'Chased off the farm through a hole in the hedge by Napoleon’s nine dogs (Chapter 5)',
      'Posthumously/in absentia accused of toppling the windmill and being Mr. Jones’s secret agent (Chapters 6–9)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Bitter Ideological Adversary',
        description:
          'Clashes with Napoleon over permanent revolution, the windmill, and farm governance until Napoleon uses force.',
      },
      {
        targetId: 'boxer',
        targetName: 'Boxer',
        relation: 'Comrade-in-Arms',
        description:
          'Fights alongside Boxer at the Cowshed; both receive "Animal Hero, First Class."',
      },
    ],
    characterDevelopment:
      'Transitions from the most visible, energetic reformer on the pasture to a hunted exile in Chapter 5, and finally into a mythic phantom blamed for every broken egg, weed-choked field, and collapsed wall.',
    symbolism:
      'Represents Leon Trotsky and the intellectual revolutionary vanguard—brilliant in theory and military organization, yet outmaneuvered by bureaucratic and police apparatus.',
    chaptersAppearing: [2, 3, 4, 5, 6, 7, 8, 9],
    animations: [
      { id: 'idle', label: 'Alert & Inventive', description: 'Quick, attentive posture scanning the knoll.' },
      { id: 'action', label: 'Explain Windmill Plans', description: 'Animated gestures pointing toward chalk diagrams on the ground.' },
      { id: 'walk', label: 'Brisk Stride', description: 'Energetic trot between committee meetings.' },
      { id: 'secondary', label: 'Sprint for the Hedge', description: 'Rapid evasive dash escaping the snapping hounds.' },
    ],
  },
  {
    id: 'squealer',
    name: 'Squealer',
    title: 'Chief Propagandist of the Regime',
    category: 'main',
    species: 'Small Fat Porker',
    speciesType: 'boar',
    faction: 'vanguard',
    colorPrimary: '#E5B5A3',
    colorSecondary: '#C9927E',
    colorAccent: '#D5AA55',
    scale: 0.94,
    farmPosition: [1.8, 0, 0.9],
    defaultRotationY: -0.35,
    cameraPosition: [1.8, 1.6, 3.6],
    cameraTarget: [1.8, 0.55, 0.9],
    signatureQuote:
      'Comrades, surely there is no one among you who wants to see Jones come back?',
    introduction:
      'A small, round-cheeked porker with twinkling eyes, nimble movements, and a shrill voice. Whenever he argues a difficult point, he skips from side to side and whisks his tail in a manner so persuasive that the animals say he could turn black into white.',
    personality: ['Persuasive', 'Cunning', 'Theatrical', 'Manipulative', 'Unscrupulous'],
    roleInNovel:
      'The voice of official propaganda who justifies every privilege of the pigs, fabricates production statistics, rewrites the Seven Commandments by night, and weaponizes the animals’ fear of Mr. Jones’s return.',
    importantEvents: [
      'Convinces the animals that pigs must consume all milk and apples to preserve their "brainwork" (Chapter 3)',
      'Explains that Napoleon’s opposition to the Windmill was merely a clever manoeuvre called "tactics" (Chapter 5)',
      'Assures Clover that the Fourth Commandment always read "No animal shall sleep in a bed with sheets" (Chapter 6)',
      'Rewrites the history of the Battle of the Cowshed to cast Snowball as a traitor (Chapter 7)',
      'Falls from a broken ladder at midnight beside a lantern and a pot of white paint while altering the Fifth Commandment (Chapter 8)',
      'Fabricates a tearful story of Boxer’s hospital care to cover up his sale to the knacker (Chapter 9)',
      'Trains the sheep in secret to bleat "Four legs good, two legs better!" and walks upright (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Loyal Apologist',
        description:
          'Translates Napoleon’s raw decrees into pseudo-scientific and emotional appeals.',
      },
      {
        targetId: 'clover',
        targetName: 'Clover & Muriel',
        relation: 'Gaslit Audience',
        description:
          'Exploits the animals’ imperfect literacy and fading memories to convince them the Commandments never changed.',
      },
    ],
    characterDevelopment:
      'Grows physically fatter as the other animals starve—until by Chapter 10 he can scarcely see out of his eyes—while his rhetoric escalates from defensive excuses to outright historical invention.',
    symbolism:
      'Represents state-controlled propaganda organs (such as *Pravda*) and the systematic corruption of language to manufacture consent.',
    chaptersAppearing: [2, 3, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Twinkling Gaze', description: 'Nimble, expectant stance with twitching tail.' },
      { id: 'action', label: 'Skip & Persuade', description: 'Skips rapidly from side to side while whisking his tail persuasively.' },
      { id: 'walk', label: 'Brisk Patrol', description: 'Quick-footed trot around the farmyard.' },
      { id: 'secondary', label: 'Read Statistics Scroll', description: 'Holds forth reciting 200% and 500% production increases.' },
    ],
  },
  {
    id: 'boxer',
    name: 'Boxer',
    title: 'The Eighteen-Hand Cart-Horse · "Animal Hero, First Class"',
    category: 'main',
    species: 'Shire Draft Horse',
    speciesType: 'horse',
    faction: 'labourers',
    colorPrimary: '#5A3826',
    colorSecondary: '#382217',
    colorAccent: '#F2E9D8',
    scale: 1.25,
    farmPosition: [-4.2, 0, 2.4],
    defaultRotationY: 0.75,
    cameraPosition: [-1.4, 2.2, 4.8],
    cameraTarget: [-4.2, 1.0, 2.4],
    signatureQuote:
      'I will work harder! ... If Comrade Napoleon says it, it must be right.',
    introduction:
      'An enormous beast nearly eighteen hands high and as strong as any two ordinary horses put together, marked by a white stripe down his nose. Though not of first-rate intelligence, Boxer is universally admired for his steadiness of character, gentleness toward smaller creatures, and superhuman labour.',
    personality: ['Selfless', 'Tireless', 'Devoted', 'Gentle', 'Trusting'],
    roleInNovel:
      'The physical backbone of Animal Farm whose unsparing toil makes both the harvests and the Windmill possible, and whose betrayal in Chapter 9 forms the emotional climax of the novel.',
    importantEvents: [
      'Steps carefully into the Big Barn to avoid trampling small animals and throws his straw hat onto the fire (Chapters 1–2)',
      'Wakes half an hour early every morning to volunteer extra labour and adopts "I will work harder" (Chapter 3)',
      'Rears like a stallion at the Battle of the Cowshed and mourns when he fears he killed a stable-lad (Chapter 4)',
      'Adopts his second fatal maxim: "Napoleon is always right" (Chapter 5)',
      'Strains against slipping limestone boulders in the quarry and works by harvest moonlight (Chapter 6)',
      'Effortlessly pins one of Napoleon’s mad dogs with his great hoof during the purge, releasing it on Napoleon’s order (Chapter 7)',
      'Splits his hoof and takes a dozen pellets in his hind leg during the Battle of the Windmill (Chapter 8)',
      'Collapses with a failed lung while hauling stone and is sold by the pigs to Alfred Simmonds, the horse-slaughterer (Chapter 9)',
    ],
    relationships: [
      {
        targetId: 'clover',
        targetName: 'Clover',
        relation: 'Devoted Companion',
        description:
          'Clover tends his split hoof with herb poultices and begs him not to overstrain his lungs.',
      },
      {
        targetId: 'benjamin',
        targetName: 'Benjamin',
        relation: 'Silent Sunday Friend',
        description:
          'Spends Sundays grazing silently side by side with Benjamin, who breaks his lifelong detachment in a desperate bid to save Boxer from the knacker’s van.',
      },
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Betrayed Idol',
        description:
          'Trusts Napoleon implicitly until the very moment the slaughterer’s van locks him inside.',
      },
    ],
    characterDevelopment:
      'Begins in peak physical majesty as the joyful champion of the first harvest, gradually wears down his iron frame through sixty-hour weeks, split hooves, and starvation rations, and meets a tragic end when his strength can no longer serve the state.',
    symbolism:
      'Symbolizes the loyal, hardworking proletariat (and the Stakhanovite worker movement) whose earnest devotion and lack of critical literacy leave them vulnerable to exploitation and betrayal.',
    chaptersAppearing: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    animations: [
      { id: 'idle', label: 'Steadfast Stance', description: 'Gentle head nod and steady breathing.' },
      { id: 'action', label: 'Haul Quarry Stone', description: 'Braces his mighty shoulders and leans forward pulling a heavy load.' },
      { id: 'walk', label: 'Heavy Draft Stride', description: 'Powerful, rhythmic trot across the pasture.' },
      { id: 'secondary', label: 'Exhaustion & Strain', description: 'Lowered head and laboured breathing from overwork.' },
    ],
  },
  {
    id: 'clover',
    name: 'Clover',
    title: 'The Stout Motherly Mare · Conscience of the Farm',
    category: 'main',
    species: 'Draft Mare',
    speciesType: 'horse',
    faction: 'labourers',
    colorPrimary: '#6E4732',
    colorSecondary: '#4A2F20',
    colorAccent: '#294B35',
    scale: 1.14,
    farmPosition: [-5.8, 0, 2.8],
    defaultRotationY: 0.9,
    cameraPosition: [-3.0, 2.0, 5.2],
    cameraTarget: [-5.8, 0.9, 2.8],
    signatureQuote:
      'If she herself had had any picture of the future, it had been of a society of animals set free from hunger and the whip, all equal, each working according to his capacity, the strong protecting the weak...',
    introduction:
      'A stout, motherly mare approaching middle life who shelters orphaned ducklings inside her foreleg during Old Major’s speech. Clover is one of the few animals who survives from the night of the first assembly to the final banquet in Chapter 10.',
    personality: ['Compassionate', 'Maternal', 'Perceptive', 'Loyal', 'Sorrowful'],
    roleInNovel:
      'The emotional and moral anchor of the narrative through whose eyes the reader experiences the grief of the purges, the loss of Boxer, and the final unrecognizable transformation of the pigs.',
    importantEvents: [
      'Forms a protective wall around the lost brood of ducklings in the Big Barn (Chapter 1)',
      'Confronts Mollie gently about Pilkington’s man and discovers the hidden sugar and ribbons (Chapter 5)',
      'Asks Muriel to read the Fourth Commandment when the pigs move into the Farmhouse beds (Chapter 6)',
      'Looks down from Windmill Knoll with tear-filled eyes after the executions and leads a mournful singing of "Beasts of England" (Chapter 7)',
      'Nurses Boxer’s split hoof and screams for him to escape the horse-slaughterer’s van (Chapter 9)',
      'Leads the animals to the Farmhouse window in old age and cannot tell pig from man (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'boxer',
        targetName: 'Boxer',
        relation: 'Lifelong Partner in Toil',
        description:
          'Works beside Boxer in the fields and tries in vain to protect him from working himself to death.',
      },
      {
        targetId: 'benjamin',
        targetName: 'Benjamin',
        relation: 'Fellow Survivor',
        description:
          'Grows old alongside Benjamin; asks him to read the single remaining Commandment in Chapter 10.',
      },
    ],
    characterDevelopment:
      'Moves from hopeful revolutionary disciple to a silent, grieving witness who senses the betrayal of Old Major’s vision in her heart even though she lacks the literacy and vocabulary to articulate her protest.',
    symbolism:
      'Represents the compassionate, enduring moral conscience of the common people who recognize tyranny through lived sorrow even when state propaganda deprives them of the words to challenge it.',
    chaptersAppearing: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Gentle Watch', description: 'Calm, protective maternal posture.' },
      { id: 'action', label: 'Comforting Gesture', description: 'Bows her head gently as if sheltering the weak or tending Boxer.' },
      { id: 'walk', label: 'Measured Canter', description: 'Steady, careful stride across the meadow.' },
      { id: 'secondary', label: 'Sorrowful Gaze', description: 'Looks toward the knoll and farmhouse in quiet grief.' },
    ],
  },
  {
    id: 'benjamin',
    name: 'Benjamin',
    title: 'The Elderly Donkey · Cynical Witness',
    category: 'main',
    species: 'Donkey',
    speciesType: 'donkey',
    faction: 'skeptics',
    colorPrimary: '#7D7B76',
    colorSecondary: '#54524E',
    colorAccent: '#D8CEBC',
    scale: 1.0,
    farmPosition: [-6.4, 0, -0.4],
    defaultRotationY: 1.1,
    cameraPosition: [-3.8, 1.7, 1.8],
    cameraTarget: [-6.4, 0.7, -0.4],
    signatureQuote:
      'Donkeys live a long time. None of you has ever seen a dead donkey.',
    introduction:
      'The oldest animal on the farm and the worst tempered. Benjamin seldom talks, never laughs, and can read as well as any pig—yet refuses to meddle in politics, convinced that hunger, hardship, and disappointment are the unalterable law of life.',
    personality: ['Cynical', 'Stoic', 'Observant', 'Literate', 'Devoted to Boxer'],
    roleInNovel:
      'The clear-eyed skeptic who sees through every deception—from Frederick’s blasting powder to Squealer’s midnight ladder crash—but withholds his voice until Boxer is taken away.',
    importantEvents: [
      'Refuses to grow enthusiastic over either the Rebellion or the Windmill, working at the same slow obstinate pace (Chapters 2–5)',
      'Correctly deduces that Frederick’s men are packing blasting powder into the base of the Windmill (Chapter 8)',
      'Nods his muzzle knowingly after Squealer is found beside the broken ladder and white paint pot (Chapter 8)',
      'Gallops for the first time in his life to warn the animals and reads the horse-slaughterer’s sign on Boxer’s van (Chapter 9)',
      'Breaks his lifelong rule to read the final altered Commandment aloud to Clover on the tarred barn wall (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'boxer',
        targetName: 'Boxer',
        relation: 'Deepest Attachment',
        description:
          'Devoted to Boxer beneath his gruff exterior; Boxer’s betrayal shatters Benjamin’s detached reserve.',
      },
      {
        targetId: 'clover',
        targetName: 'Clover',
        relation: 'Companion in Old Age',
        description:
          'Shares the memory of the old days with Clover when almost everyone else has forgotten.',
      },
    ],
    characterDevelopment:
      'Maintains an aloof, fatalistic detachment through eight chapters until the crisis of Boxer’s abduction forces him into frantic action—too late to save his friend, leaving him more morose and taciturn than ever.',
    symbolism:
      'Represents skeptical intellectuals who recognize totalitarian manipulation clearly, yet whose cynical refusal to speak out early renders them powerless when tragedy strikes.',
    chaptersAppearing: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Stoic Observation', description: 'Still, unblinking stance with ears angled back.' },
      { id: 'action', label: 'Read the Wall', description: 'Steps forward and nods his long muzzle knowingly.' },
      { id: 'walk', label: 'Obstinate Pace', description: 'Slow, unhurried, deliberate walk.' },
      { id: 'secondary', label: 'Urgent Warning', description: 'Stamps his small hooves and brays in alarm for Boxer.' },
    ],
  },
  {
    id: 'mollie',
    name: 'Mollie',
    title: 'The Foolish White Carriage Mare',
    category: 'main',
    species: 'White Mare',
    speciesType: 'horse',
    faction: 'skeptics',
    colorPrimary: '#F7F3EB',
    colorSecondary: '#DFD8C8',
    colorAccent: '#9D4437',
    scale: 1.08,
    farmPosition: [-1.8, 0, 7.2],
    defaultRotationY: 0.4,
    cameraPosition: [0.6, 1.9, 10.2],
    cameraTarget: [-1.8, 0.85, 7.2],
    signatureQuote:
      'Will there still be sugar after the Rebellion? And shall I still be allowed to wear ribbons in my mane?',
    introduction:
      'The pretty, foolish white mare who draws Mr. Jones’s trap. Mollie cares nothing for political theory; her chief attachments are lump sugar, personal admiration, and the crimson ribbons plaited into her white mane.',
    personality: ['Vain', 'Pampered', 'Materialistic', 'Flighty', 'Apolitical'],
    roleInNovel:
      'Illustrates how those privileged under the old regime prioritize personal luxury over collective freedom, ultimately defecting back to human servitude.',
    importantEvents: [
      'Arrives late to Old Major’s meeting chewing sugar and flirting her ribboned mane (Chapter 1)',
      'Lingers in Mrs. Jones’s bedroom holding a blue ribbon against her shoulder before the mirror (Chapter 2)',
      'Learns only the six letters that spell her own name, decorating them with flowers (Chapter 3)',
      'Hides in her stall with her head buried in the hay during the Battle of the Cowshed (Chapter 4)',
      'Confronted by Clover after allowing a man from Foxwood to stroke her nose; defects three days later to pull a publican’s dogcart for sugar and scarlet ribbons (Chapter 5)',
    ],
    relationships: [
      {
        targetId: 'clover',
        targetName: 'Clover',
        relation: 'Concerned Questioner',
        description:
          'Clover gently confronts Mollie about her secret dealings with humans at the hedge.',
      },
      {
        targetId: 'snowball',
        targetName: 'Snowball',
        relation: 'Stern Critic',
        description:
          'Snowball throws her market-day ribbons onto the rubbish fire, calling them "the badge of slavery."',
      },
    ],
    characterDevelopment:
      'Never internalizes the ideals of the Rebellion; after brief, reluctant participation in the harvest, she trades her freedom for sugar cubes and a newly clipped coat.',
    symbolism:
      'Represents the pampered bourgeoisie and White Russian emigrés who fled after the revolution rather than give up their material comforts and ribbons.',
    chaptersAppearing: [1, 2, 3, 4, 5],
    animations: [
      { id: 'idle', label: 'Dainty Pose', description: 'Graceful stance admiring her reflection.' },
      { id: 'action', label: 'Toss Ribboned Mane', description: 'Flirts her white mane to show off her crimson ribbons.' },
      { id: 'walk', label: 'Mincing Step', description: 'Light, prancing carriage-horse gait.' },
      { id: 'secondary', label: 'Shy Turn', description: 'Turns away defensively when questioned about sugar.' },
    ],
  },

  // =========================================================================
  // SUPPORTING CHARACTERS (8)
  // =========================================================================
  {
    id: 'moses',
    name: 'Moses the Raven',
    title: 'Preacher of Sugarcandy Mountain',
    category: 'supporting',
    species: 'Tame Raven',
    speciesType: 'raven',
    faction: 'skeptics',
    colorPrimary: '#202421',
    colorSecondary: '#302C27',
    colorAccent: '#D5AA55',
    scale: 0.85,
    farmPosition: [3.2, 0, -2.8],
    defaultRotationY: -0.6,
    cameraPosition: [1.8, 1.8, -0.5],
    cameraTarget: [3.2, 1.1, -2.8],
    signatureQuote:
      'Up there, comrades, just on the other side of that dark cloud that you can see—there it lies, Sugarcandy Mountain, that happy country where we poor animals shall rest for ever from our labours!',
    introduction:
      'Mr. Jones’s especial pet: a clever talker who does no work and tells tales of a mysterious country beyond the clouds called Sugarcandy Mountain, where it is Sunday seven days a week and lump sugar grows on the hedges.',
    personality: ['Eloquent', 'Idle', 'Opportunistic', 'Mystical'],
    roleInNovel:
      'Flies after Mrs. Jones during the Rebellion, then returns in Chapter 9 when the animals are starving; the pigs publicly mock his tales yet grant him a daily gill of beer because his promise of an afterlife pacifies the suffering workers.',
    importantEvents: [
      'Sleeps on his perch behind the back door during Old Major’s speech (Chapter 1)',
      'Preaches of Sugarcandy Mountain and flees the farm when Jones is expelled (Chapter 2)',
      'Reappears in Chapter 9 and is tolerated by the pigs with a daily allowance of beer (Chapters 9–10)',
    ],
    relationships: [
      {
        targetId: 'mr-jones',
        targetName: 'Mr. Jones',
        relation: 'Former Patron',
        description: 'Fed crusts of bread soaked in beer by Mr. Jones.',
      },
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Cynical Toleration',
        description: 'Allowed to preach without working once the regime finds his otherworldly promises useful.',
      },
    ],
    characterDevelopment:
      'Remains completely unchanged across the years, proving adaptable to both human and porcine rulers.',
    symbolism:
      'Represents institutionalized religion (specifically the Russian Orthodox Church)—initially suppressed by revolutionaries as an opiate, then cynically reinstated by the state to console an exhausted populace.',
    chaptersAppearing: [1, 2, 9, 10],
    animations: [
      { id: 'idle', label: 'Perched Watch', description: 'Rests atop his wooden stump scanning the yard.' },
      { id: 'action', label: 'Point to the Clouds', description: 'Flaps his black wings and points his beak skyward.' },
      { id: 'walk', label: 'Hop & Croak', description: 'Rhythmic perch hop.' },
      { id: 'secondary', label: 'Spread Wings', description: 'Broad wing stretch.' },
    ],
  },
  {
    id: 'dogs',
    name: 'Jessie, Bluebell & The Guard Dogs',
    title: 'Napoleon’s Brass-Collared Retinue',
    category: 'supporting',
    species: 'Farm Hounds',
    speciesType: 'dog',
    faction: 'enforcers',
    colorPrimary: '#3D352E',
    colorSecondary: '#202421',
    colorAccent: '#D5AA55',
    scale: 1.0,
    farmPosition: [3.8, 0, -0.8],
    defaultRotationY: -0.4,
    cameraPosition: [2.2, 1.6, 1.8],
    cameraTarget: [3.8, 0.55, -0.8],
    signatureQuote:
      'Deep, menacing growls silenced the assembly before a single protest could be spoken.',
    introduction:
      'While Jessie and Bluebell are original farm dogs who attend Old Major’s speech, their nine puppies are taken at weaning by Napoleon into the harness-room loft and reared into wolf-like enforcers wearing brass-studded collars.',
    personality: ['Ferocious', 'Obedient', 'Intimidating', 'Unquestioning'],
    roleInNovel:
      'Provide the physical monopoly on violence that enables Napoleon to overthrow Sunday democracy, silence dissent, guard the Farmhouse beds, and carry out the Chapter 7 executions.',
    importantEvents: [
      'Jessie, Bluebell, and Pincher attend Old Major’s assembly (Chapter 1)',
      'Nine puppies are secluded by Napoleon in the harness-room loft (Chapter 3)',
      'Charge into the barn to chase Snowball into exile (Chapter 5)',
      'Escort Napoleon everywhere and tear out the throats of confessing animals during the purge (Chapter 7)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Absolute Master',
        description: 'Wag their tails to Napoleon just as the old dogs did to Mr. Jones.',
      },
      {
        targetId: 'snowball',
        targetName: 'Snowball',
        relation: 'Hunted Target',
        description: 'Drive Snowball off the pasture at Napoleon’s high-pitched whimper.',
      },
    ],
    characterDevelopment:
      'Transform from ordinary farm companions into an privileged, well-fed praetorian guard exempt from field labour.',
    symbolism:
      'Represents the secret police and state security apparatus (NKVD/KGB) used to enforce totalitarian rule through terror.',
    chaptersAppearing: [1, 3, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Guard Stance', description: 'Alert, tense posture beside the Farmhouse path.' },
      { id: 'action', label: 'Menacing Growl', description: 'Low crouch and bared teeth warning off dissenters.' },
      { id: 'walk', label: 'Prowling Escort', description: 'Pacing patrol step.' },
      { id: 'secondary', label: 'Lunge Forward', description: 'Aggressive bound forward.' },
    ],
  },
  {
    id: 'sheep',
    name: 'Muriel & The Sheep Flock',
    title: 'Readers & Chanting Chorus of the Pasture',
    category: 'supporting',
    species: 'White Goat & Pasture Sheep',
    speciesType: 'sheep',
    faction: 'labourers',
    colorPrimary: '#EAE3D2',
    colorSecondary: '#2D2A27',
    colorAccent: '#294B35',
    scale: 0.95,
    farmPosition: [3.2, 0, 2.8],
    defaultRotationY: -0.8,
    cameraPosition: [1.2, 1.6, 5.2],
    cameraTarget: [3.2, 0.5, 2.8],
    signatureQuote:
      'Four legs good, two legs bad! ... Four legs good, two legs BETTER!',
    introduction:
      'While Muriel the white goat learns to read well enough to spell out the altered Commandments for Clover, the sheep flock cannot get past the letter A—memorizing instead whatever slogan the pigs teach them to bleat for hours on end.',
    personality: ['Impressionable', 'Conformist', 'Vocal'],
    roleInNovel:
      'Demonstrate the contrast between Muriel’s quiet literacy and the sheep’s mindless chanting, which Napoleon and Squealer use to drown out Snowball’s speeches and any public protest.',
    importantEvents: [
      'Learn the maxim "Four legs good, two legs bad" and bleat it during crucial moments of Snowball’s speeches (Chapters 3 & 5)',
      'Muriel reads the altered Fourth, Fifth, and Sixth Commandments aloud to Clover (Chapters 6 & 8)',
      'Taken to a birch spinney for a week by Squealer and taught to bleat "Four legs good, two legs BETTER!" as the pigs march out on hind legs (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'squealer',
        targetName: 'Squealer',
        relation: 'Chorus Director',
        description: 'Trained by Squealer to chant slogans whenever awkward questions arise.',
      },
      {
        targetId: 'clover',
        targetName: 'Clover',
        relation: 'Trusted Reader (Muriel)',
        description: 'Muriel spells out the white lettering on the barn wall for Clover.',
      },
    ],
    characterDevelopment:
      'Their slogan inverts completely from anti-human solidarity in Chapter 3 to total endorsement of porcine-human hierarchy in Chapter 10.',
    symbolism:
      'The sheep represent the easily manipulated masses who repeat state slogans without critical thought, preventing reasoned public debate.',
    chaptersAppearing: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Meadow Grazing', description: 'Peaceful grazing in the pasture.' },
      { id: 'action', label: 'Chant Slogan', description: 'Rhythmic bobbing as the flock bleats in unison.' },
      { id: 'walk', label: 'Flock Trot', description: 'Moving together across the green.' },
      { id: 'secondary', label: 'Spell Out Words', description: 'Attentive head tilt inspecting the wall.' },
    ],
  },
  {
    id: 'hens-and-cows',
    name: 'The Hens & The Dairy Cows',
    title: 'Producers of Milk & Eggs',
    category: 'supporting',
    species: 'Black Minorca Hens & Dairy Cows',
    speciesType: 'cow',
    faction: 'labourers',
    colorPrimary: '#7A5038',
    colorSecondary: '#F2E9D8',
    colorAccent: '#9D4437',
    scale: 1.05,
    farmPosition: [-3.4, 0, -4.6],
    defaultRotationY: 0.4,
    cameraPosition: [-1.4, 1.8, -2.0],
    cameraTarget: [-3.4, 0.7, -4.6],
    signatureQuote:
      'To take the eggs away now was murder. For the first time since the expulsion of Jones, there was something resembling a rebellion.',
    introduction:
      'The cows whose five buckets of frothy milk vanish on the first day of the Rebellion, and the Black Minorca pullets who stage the only open insurrection against Napoleon when ordered to surrender four hundred eggs a week.',
    personality: ['Industrious', 'Exploited', 'Defiant under pushing'],
    roleInNovel:
      'Highlight Old Major’s original warning—that under tyranny the cows’ milk and hens’ eggs are stolen from them—by showing the exact same expropriation repeated by the pigs.',
    importantEvents: [
      'Five buckets of cows’ milk are secretly mixed into the pigs’ mash (Chapters 2–3)',
      'Led by three Black Minorca pullets, the hens fly to the rafters to smash their eggs rather than surrender them to Whymper’s trade contract (Chapter 7)',
      'Starved into submission after five days; nine hens die and the ringleaders are executed at the purge (Chapter 7)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Expropriator',
        description: 'Sells up to six hundred eggs a week to buy grain, timber, and whisky.',
      },
    ],
    characterDevelopment:
      'Move from joyful participants in the first harvest to exploited producers whose resistance is crushed by ration blockades and executions.',
    symbolism:
      'Represent the peasant farmers (such as the Ukrainian peasantry during forced collectivization) who resisted state confiscation of their produce and suffered famine and reprisals.',
    chaptersAppearing: [1, 2, 3, 6, 7, 8, 9],
    animations: [
      { id: 'idle', label: 'Barnyard Rest', description: 'Chewing the cud beside the barn.' },
      { id: 'action', label: 'Protest & Lowing', description: 'Restless head toss and defiant movement.' },
      { id: 'walk', label: 'Pasture Amble', description: 'Slow barnyard walk.' },
      { id: 'secondary', label: 'Gaze at Milk Pails', description: 'Looking down intently.' },
    ],
  },
  {
    id: 'mr-jones',
    name: 'Mr. Jones',
    title: 'Former Master of Manor Farm',
    category: 'supporting',
    species: 'Human Farmer',
    speciesType: 'human',
    faction: 'humans',
    colorPrimary: '#4A3B32',
    colorSecondary: '#202421',
    colorAccent: '#9D4437',
    scale: 1.1,
    farmPosition: [1.6, 0, 9.8],
    defaultRotationY: 3.14,
    cameraPosition: [1.6, 2.0, 13.0],
    cameraTarget: [1.6, 1.0, 9.8],
    signatureQuote:
      'Surely, comrades, there is no one among you who wants to see Jones come back?',
    introduction:
      'Once a capable albeit hard master, Mr. Jones falls into heavy drinking at the Red Lion in Willingdon after losing money in a lawsuit. His neglect leaves the animals unfed on Midsummer’s Eve, sparking the Rebellion.',
    personality: ['Neglectful', 'Intemperate', 'Cruel', 'Complacent'],
    roleInNovel:
      'The original tyrant whose expulsion launches Animal Farm, whose failed armed return causes the Battle of the Cowshed, and whose name becomes Squealer’s ultimate bogeyman—until Napoleon adopts his clothes, bed, and title.',
    importantEvents: [
      'Fires number 6 shot into the barn wall after being awakened by "Beasts of England" (Chapter 1)',
      'Leaves the animals unfed on Midsummer’s Eve and is driven out through the five-barred gate (Chapter 2)',
      'Returns with a gun and men from Foxwood and Pinchfield at the Battle of the Cowshed, losing his gun in the mud (Chapter 4)',
      'Gives up hope of reclaiming the farm and dies in an inebriates’ home in another part of the country (Chapters 6 & 10)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Mirror Image',
        description: 'Napoleon moves into Jones’s bedroom, wears his clothes, and restores "The Manor Farm."',
      },
    ],
    characterDevelopment:
      'Diminishes from an active oppressor to a drunken exile at the Red Lion taproom, while his habits are reincarnated inside the pigs.',
    symbolism:
      'Represents Tsar Nicholas II and the decaying autocracy whose incompetence and neglect precipitated revolution.',
    chaptersAppearing: [1, 2, 4, 6, 10],
    animations: [
      { id: 'idle', label: 'Lantern Watch', description: 'Unsteady stance outside the Farm Gate.' },
      { id: 'action', label: 'Raise Shotgun', description: 'Brandishes his weapon toward the yard.' },
      { id: 'walk', label: 'Lurching Stride', description: 'Heavy walk along the cart-track.' },
      { id: 'secondary', label: 'Retreat', description: 'Turns back toward the main road.' },
    ],
  },
  {
    id: 'mr-pilkington',
    name: 'Mr. Pilkington of Foxwood',
    title: 'Gentleman Farmer & Banquet Guest',
    category: 'supporting',
    species: 'Human Farmer',
    speciesType: 'human',
    faction: 'humans',
    colorPrimary: '#294B35',
    colorSecondary: '#302C27',
    colorAccent: '#D5AA55',
    scale: 1.1,
    farmPosition: [8.6, 0, -1.6],
    defaultRotationY: -0.7,
    cameraPosition: [5.8, 2.0, 1.2],
    cameraTarget: [8.6, 1.0, -1.6],
    signatureQuote:
      'If you have your lower animals to contend with, we have our lower classes!',
    introduction:
      'The easy-going gentleman farmer who owns Foxwood, a large, neglected, old-fashioned estate overgrown with woodland. Though initially frightened by the Rebellion, he ultimately dines with Napoleon in Chapter 10 and praises the pigs for extracting more work on less food than any farm in the county.',
    personality: ['Aristocratic', 'Easy-going', 'Calculating', 'Cynical'],
    roleInNovel:
      'Represents one pole of Animal Farm’s diplomatic balancing act and delivers the chilling Chapter 10 toast equating the farm’s "lower animals" with human "lower classes."',
    importantEvents: [
      'Spreads rumours against Animal Farm and sends men to the Battle of the Cowshed (Chapter 4)',
      'Sends the note "Serves you right" when Napoleon sells the timber to Frederick instead of him (Chapter 8)',
      'Toasts Napoleon in the Farmhouse dining room before quarrelling violently when both play an Ace of Spades simultaneously (Chapter 10)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Banquet Ally & Card Rival',
        description: 'Clinks beer mugs with Napoleon before both cheat at cards simultaneously.',
      },
      {
        targetId: 'mr-frederick',
        targetName: 'Mr. Frederick',
        relation: 'Bitter Neighbor',
        description: 'On permanently bad terms with Frederick of Pinchfield.',
      },
    ],
    characterDevelopment:
      'Shifts from hostile neighbor to admiring business partner once he sees that the pigs rule their workers more harshly than human farmers do.',
    symbolism:
      'Represents the traditional Western capitalist powers (Britain and the United States)—governing an old, sprawling empire ("Foxwood"), pragmatic in diplomacy, and quick to enter cold-war rivalry once wartime toasts end.',
    chaptersAppearing: [4, 6, 7, 8, 10],
    animations: [
      { id: 'idle', label: 'Country Gentleman', description: 'Relaxed posture near the Farmhouse garden.' },
      { id: 'action', label: 'Raise Banquet Toast', description: 'Lifts his mug in a toast to Animal Farm.' },
      { id: 'walk', label: 'Inspection Stroll', description: 'Leisurely walk admiring the Windmill.' },
      { id: 'secondary', label: 'Play Ace of Spades', description: 'Slams his hand down in the final quarrel.' },
    ],
  },
  {
    id: 'mr-frederick',
    name: 'Mr. Frederick of Pinchfield',
    title: 'Ruthless Owner of Pinchfield Farm',
    category: 'supporting',
    species: 'Human Farmer',
    speciesType: 'human',
    faction: 'humans',
    colorPrimary: '#302C27',
    colorSecondary: '#1B1918',
    colorAccent: '#9D4437',
    scale: 1.1,
    farmPosition: [-2.2, 0, 9.8],
    defaultRotationY: 2.9,
    cameraPosition: [-2.2, 2.0, 13.0],
    cameraTarget: [-2.2, 1.0, 9.8],
    signatureQuote:
      'The banknotes were forgeries! Frederick had got the timber for nothing!',
    introduction:
      'The tough, shrewd owner of Pinchfield, a smaller and better-kept farm adjoining Animal Farm. Perpetually involved in lawsuits and notorious for driving hard bargains and mistreating his animals, Frederick cheats Napoleon in the timber deal and invades the pasture with guns and blasting powder.',
    personality: ['Shrewd', 'Ruthless', 'Treacherous', 'Aggressive'],
    roleInNovel:
      'Catalyzes the diplomatic crisis and military invasion of Chapter 8, paying for the beech timber with forged five-pound notes and dynamiting the newly completed Windmill.',
    importantEvents: [
      'Joins Pilkington in spreading propaganda against Animal Farm (Chapter 4)',
      'Secretly negotiates with Napoleon to buy the seasoned timber pile, paying in counterfeit five-pound notes (Chapter 8)',
      'Invades Animal Farm with fifteen armed men and blows up the Windmill with blasting powder before being driven back in the Battle of the Windmill (Chapter 8)',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Deceived Pact Partner',
        description: 'Outwits Napoleon with forged currency and immediately launches an armed invasion.',
      },
      {
        targetId: 'mr-pilkington',
        targetName: 'Mr. Pilkington',
        relation: 'Hostile Neighbor',
        description: 'Despises Pilkington, enabling Napoleon to play the two farmers against each other until the pact backfires.',
      },
    ],
    characterDevelopment:
      'Alternates in state propaganda from monster to trusted trade partner and back to mortal enemy within days.',
    symbolism:
      'Represents Adolf Hitler and Nazi Germany—ruthless inside his borders, signing a sudden non-aggression/trade pact (the Molotov–Ribbentrop Pact) before launching a devastating invasion.',
    chaptersAppearing: [4, 6, 7, 8],
    animations: [
      { id: 'idle', label: 'Hard Bargainer', description: 'Stern, calculating stance.' },
      { id: 'action', label: 'Ignite Blasting Powder', description: 'Aggressive command gesture toward the Windmill.' },
      { id: 'walk', label: 'March Through Gate', description: 'Forceful stride.' },
      { id: 'secondary', label: 'Offer Banknotes', description: 'Extends counterfeit notes.' },
    ],
  },
  {
    id: 'mr-whymper',
    name: 'Mr. Whymper',
    title: 'Solicitor of Willingdon & Trade Broker',
    category: 'supporting',
    species: 'Human Solicitor',
    speciesType: 'human',
    faction: 'humans',
    colorPrimary: '#2B302C',
    colorSecondary: '#202421',
    colorAccent: '#D5AA55',
    scale: 1.04,
    farmPosition: [6.2, 0, 1.2],
    defaultRotationY: -0.9,
    cameraPosition: [3.8, 1.8, 3.8],
    cameraTarget: [6.2, 0.95, 1.2],
    signatureQuote:
      'Sharp enough to have realised earlier than anyone else that Animal Farm would need a broker and that the commissions would be worth having.',
    introduction:
      'A sly-looking little man with side whiskers, a solicitor in a very small way of business in Willingdon who visits Animal Farm every Monday morning to broker grain, eggs, timber, machinery, and eventually alcohol and wireless sets for the pigs.',
    personality: ['Sly', 'Mercenary', 'Observant', 'Transactional'],
    roleInNovel:
      'Acts as the first bridge between the isolated animal republic and human commerce, growing wealthy enough on his commissions to buy himself a smart dogcart by Chapter 10.',
    importantEvents: [
      'Engaged by Napoleon in Chapter 6 to handle external trade every Monday morning',
      'Led past grain bins filled with sand in Chapter 7 so he reports to the outside world that there is no famine on Animal Farm',
      'Races up the path on his bicycle in Chapter 8 to report that Frederick’s banknotes are forgeries, and later purchases brewing booklets for Napoleon',
    ],
    relationships: [
      {
        targetId: 'napoleon',
        targetName: 'Napoleon',
        relation: 'Commercial Agent',
        description: 'Receives weekly instructions from Napoleon and profits handsomely from the farm’s trade.',
      },
    ],
    characterDevelopment:
      'Rises from a petty country solicitor to a prosperous broker on the backs of the animals’ egg and timber exports.',
    symbolism:
      'Represents foreign commercial intermediaries and opportunists who profited from trading with totalitarian states while spreading rosy reports abroad.',
    chaptersAppearing: [6, 7, 8, 9, 10],
    animations: [
      { id: 'idle', label: 'Ledger Inspection', description: 'Sly, attentive stance holding his notebook.' },
      { id: 'action', label: 'Record Commission', description: 'Nods briskly taking trade instructions.' },
      { id: 'walk', label: 'Monday Visit', description: 'Quick, purposeful walk toward the Farmhouse.' },
      { id: 'secondary', label: 'Urgent Warning', description: 'Gestures excitedly over the forged notes.' },
    ],
  },
];

