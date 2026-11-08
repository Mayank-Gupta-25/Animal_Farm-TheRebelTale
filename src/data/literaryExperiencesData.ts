export interface CommandmentEvolutionItem {
  number: number;
  originalText: string;
  alteredText: string;
  chapterAltered: number;
  violatedInChapter: number;
  paintedBy: string;
  animalReaction: string;
  historicalMeaning: string;
}

export interface PropagandaComparisonCase {
  id: string;
  chapter: number;
  title: string;
  category: 'Privilege' | 'History' | 'Scapegoating' | 'Law' | 'Betrayal';
  whatActuallyHappened: string;
  howSquealerPresentedIt: string;
  rhetoricalTechnique: string;
  outcome: string;
}

export interface PropagandaVerificationTask {
  id: string;
  decreeQuote: string;
  chapter: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface WindmillSimulationStage {
  id: string;
  stageNumber: number;
  chapterRange: string;
  chapterNumber: number;
  title: string;
  promiseVsReality: string;
  wallThicknessInches: number;
  sailSpeedRpm: number;
  weeklyWorkHours: number;
  workerRationLevel: number;
  electricStallsActive: boolean;
  structuralStatus: 'Blueprint' | '18-in Masonry' | 'Collapsed' | 'Dynamited' | 'Commercial Mill';
  description: string;
  boxerRole: string;
}

export interface QuizArenaQuestion {
  id: number;
  category: 'Events' | 'Commandments' | 'Symbolism' | 'Propaganda';
  chapter: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const COMMANDMENTS_WALL_DATA: CommandmentEvolutionItem[] = [
  {
    number: 1,
    originalText: 'Whatever goes upon two legs is an enemy.',
    alteredText: 'FOUR LEGS GOOD, TWO LEGS BETTER! (Chanted by the sheep; erased from wall in Ch. 10)',
    chapterAltered: 10,
    violatedInChapter: 6,
    paintedBy: 'Squealer (who drills the sheep in a waste patch for a week)',
    animalReaction:
      'When Clover and the animals prepare to protest the sight of pigs walking on hind legs, the sheep’s deafening chant drowns out all possible dissent.',
    historicalMeaning:
      'Illustrates how revolutionary regimes abandon foundational anti-imperialist or anti-capitalist principles once the ruling bureaucracy adopts the habits of the old elite.',
  },
  {
    number: 2,
    originalText: 'Whatever goes upon four legs, or has wings, is a friend.',
    alteredText: 'Erased in Chapter 10 in favour of the single final maxim.',
    chapterAltered: 10,
    violatedInChapter: 5,
    paintedBy: 'Squealer',
    animalReaction:
      'Already hollowed out when the nine guard dogs chased Snowball into exile and tore open the throats of fellow animals in Chapter 7.',
    historicalMeaning:
      'Demonstrates the destruction of horizontal class solidarity as the state turns comrades into suspected traitors.',
  },
  {
    number: 3,
    originalText: 'No animal shall wear clothes.',
    alteredText: 'Erased in Chapter 10 as Napoleon appears in Mr. Jones’s black coat, ratcatcher breeches, and leather leggings.',
    chapterAltered: 10,
    violatedInChapter: 8,
    paintedBy: 'Squealer',
    animalReaction:
      'First breached with green ribbons on Sundays and Napoleon’s bowler hat after the whiskey night, culminating in full human attire in Chapter 10.',
    historicalMeaning:
      'Symbolizes the visible restoration of aristocratic rank, uniform, and caste hierarchy.',
  },
  {
    number: 4,
    originalText: 'No animal shall sleep in a bed.',
    alteredText: 'No animal shall sleep in a bed WITH SHEETS.',
    chapterAltered: 6,
    violatedInChapter: 6,
    paintedBy: 'Squealer (secretly painted at night)',
    animalReaction:
      'Clover asks Muriel to spell out the Fourth Commandment; seeing "with sheets" on the wall, Clover concludes her own memory was at fault.',
    historicalMeaning:
      'The first nocturnal revision of the constitution: legalistic hair-splitting ("a bed merely means a pile of straw") used to normalize ruling-class luxury.',
  },
  {
    number: 5,
    originalText: 'No animal shall drink alcohol.',
    alteredText: 'No animal shall drink alcohol TO EXCESS.',
    chapterAltered: 8,
    violatedInChapter: 8,
    paintedBy: 'Squealer (who falls from the ladder at midnight with his lantern and paint-pot)',
    animalReaction:
      'None of the animals—except Benjamin, who merely nods cryptically—connect Squealer’s midnight fall beside the barn wall with the two new words discovered the next morning.',
    historicalMeaning:
      'Exposes how the ruling elite rewrites moral prohibitions immediately after indulging in the exact vices of the overthrown regime.',
  },
  {
    number: 6,
    originalText: 'No animal shall kill any other animal.',
    alteredText: 'No animal shall kill any other animal WITHOUT CAUSE.',
    chapterAltered: 7,
    violatedInChapter: 7,
    paintedBy: 'Squealer',
    animalReaction:
      'After the dogs execute four pigs and numerous hens, sheep, and geese in the Great Purge, Muriel reads the added words "without cause" and the animals assume they had forgotten them.',
    historicalMeaning:
      'Reflects how state terror and show trials are retroactively legalized by elastic qualifiers ("without cause") defined solely by the dictator.',
  },
  {
    number: 7,
    originalText: 'All animals are equal.',
    alteredText: 'ALL ANIMALS ARE EQUAL, BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS.',
    chapterAltered: 10,
    violatedInChapter: 3,
    paintedBy: 'Squealer',
    animalReaction:
      'Benjamin reads the single remaining inscription aloud to Clover; after that, it no longer seems strange when the pigs carry whips, buy wireless sets, and host human farmers.',
    historicalMeaning:
      'Orwell’s culminating satirical paradox: egalitarian language is preserved as a hollow shell while encoding absolute totalitarian hierarchy.',
  },
];

export const PROPAGANDA_CASES: PropagandaComparisonCase[] = [
  {
    id: 'milk-and-apples',
    chapter: 3,
    title: 'Appropriation of the Milk & Windfall Apples',
    category: 'Privilege',
    whatActuallyHappened:
      'Five buckets of frothy milk disappear after the first day’s harvest, and Napoleon orders the entire windfall apple crop reserved exclusively for the pigs’ mash.',
    howSquealerPresentedIt:
      '“We pigs are brainworkers. Science has proved that milk and apples contain substances absolutely necessary to the well-being of a pig. Surely there is no one among you who wants to see Jones come back?”',
    rhetoricalTechnique: 'Pseudoscientific Authority & Fear Appeal ("Do you want Jones back?")',
    outcome:
      'The animals immediately consent to the first formal class division on the farm out of terror that questioning the pigs might restore Mr. Jones.',
  },
  {
    id: 'cowshed-medal',
    chapter: 4,
    title: 'Snowball’s Role at the Battle of the Cowshed',
    category: 'History',
    whatActuallyHappened:
      'Snowball studied Julius Caesar’s campaigns, led the V-shaped charge in person, took buckshot wounds along his back, and was awarded "Animal Hero, First Class."',
    howSquealerPresentedIt:
      'Secret documents prove Snowball was in league with Jones from the start, attempted to lure the animals to destruction, and was only stopped when Comrade Napoleon leaped forward crying "Death to Humanity!"',
    rhetoricalTechnique: 'Documentary Fabrication & Gaslighting Eyewitness Memory',
    outcome:
      'Even Boxer, who saw Snowball bleed with his own eyes, is persuaded that "if Comrade Napoleon says it, it must be right."',
  },
  {
    id: 'windmill-origin',
    chapter: 5,
    title: 'Authorship of the Windmill Blueprints',
    category: 'History',
    whatActuallyHappened:
      'Snowball spent months drawing the Windmill blueprints in chalk on the incubator-shed floor while Napoleon opposed the project and urinated over the plans.',
    howSquealerPresentedIt:
      'The Windmill was actually Napoleon’s own creation from the beginning; Snowball had stolen the plans from among Napoleon’s papers, and Napoleon only opposed it as "tactics" to get rid of Snowball.',
    rhetoricalTechnique: 'Inversion of Authorship & Mystification ("Tactics, comrades!")',
    outcome:
      'The animals accept the explanation without knowing what the word "tactics" means, watched over by three growling guard dogs.',
  },
  {
    id: 'storm-collapse',
    chapter: 6,
    title: 'The November Gale Collapse of the Windmill',
    category: 'Scapegoating',
    whatActuallyHappened:
      'A violent November southwest gale shook the farm buildings and toppled the half-built Windmill’s thin 18-inch stone walls during the night.',
    howSquealerPresentedIt:
      'Napoleon sniffs a pig’s footprints in the grass and declares that the traitor Snowball crept onto the farm under cover of night and knocked the Windmill down out of sheer malignity.',
    rhetoricalTechnique: 'External Scapegoating to Mask Structural Failure',
    outcome:
      'Grief turns instantly into righteous fury against Snowball, uniting the exhausted animals to rebuild the walls twice as thick.',
  },
  {
    id: 'readjustment-rations',
    chapter: 9,
    title: 'Starvation Winter & Ration Cuts',
    category: 'Privilege',
    whatActuallyHappened:
      'During the freezing winter, corn and potato rations for the working animals are drastically reduced twice while the pigs gain weight and brew beer for themselves.',
    howSquealerPresentedIt:
      'Squealer reads shrill columns of statistics proving that the farm produces more oats, hay, and turnips than ever before, and always calls the cuts a "readjustment," never a "reduction."',
    rhetoricalTechnique: 'Euphemism ("Readjustment") & Statistical Flood',
    outcome:
      'Because the animals can no longer remember what conditions were like under Mr. Jones, they believe Squealer’s numbers over their own empty stomachs.',
  },
  {
    id: 'boxer-knacker',
    chapter: 9,
    title: 'Boxer’s Departure in the Knacker’s Van',
    category: 'Betrayal',
    whatActuallyHappened:
      'When Boxer’s lung collapses, Napoleon sells him to Alfred Simmonds, the horse slaughterer and glue boiler of Willingdon, and uses the money to buy a case of whiskey.',
    howSquealerPresentedIt:
      'Squealer wipes away a tear and swears he was at Boxer’s bedside in the hospital until the end—claiming the veterinarian had simply bought the old van from the knacker without repainting the sides.',
    rhetoricalTechnique: 'Sentimental Crocodile Tears & Plausible Deniability',
    outcome:
      'The animals feel enormous relief when they hear the repainting excuse, allowing the pigs to hold a hypocritical memorial banquet funded by Boxer’s body.',
  },
];

export const PROPAGANDA_VERIFICATION_TASKS: PropagandaVerificationTask[] = [
  {
    id: 'task-1',
    decreeQuote:
      '“For the time being, certainly, it had been found necessary to make a readjustment of rations (Squealer always spoke of it as a ‘readjustment,’ never as a ‘reduction’), but in comparison with the days of Jones, the improvement was enormous.”',
    chapter: 9,
    question:
      'Which two propaganda mechanisms does Squealer combine in this statement from Chapter 9?',
    options: [
      'Euphemistic substitution ("readjustment") and exploiting the animals’ fading historical memory with unverifiable statistics.',
      'Open admission of economic failure paired with a promise of democratic elections.',
      'Appealing to Mr. Pilkington’s agricultural advice and offering extra Sunday holidays.',
      'Blaming Benjamin the donkey for eating the winter potato store.',
    ],
    correctIndex: 0,
    explanation:
      'Orwell highlights how totalitarian language replaces harsh realities ("reduction") with bureaucratic euphemisms ("readjustment") while flooding citizens with numbers they have no baseline memory to verify.',
  },
  {
    id: 'task-2',
    decreeQuote:
      '“It was the most affecting sight I have ever seen! I was at his bedside at the very last... ‘Forward, comrades!’ he whispered. ‘Forward in the name of the Rebellion. Long live Animal Farm! Long live Comrade Napoleon!’”',
    chapter: 9,
    question:
      'Why does Squealer invent a sentimental deathbed speech for Boxer after the knacker’s van incident?',
    options: [
      'Because Boxer had left a written will in the harness-room.',
      'To neutralize Benjamin’s eyewitness account of the slaughterer’s van and co-opt Boxer’s moral authority to reinforce loyalty to Napoleon.',
      'Because Mr. Whymper asked the pigs to publish an obituary in the Willingdon newspaper.',
      'To persuade Mollie to return to Animal Farm.',
    ],
    correctIndex: 1,
    explanation:
      'By fabricating Boxer’s final words—"Long live Comrade Napoleon!"—Squealer not only covers up the sale of Boxer to the knacker, but turns the farm’s most beloved worker into a posthumous mouthpiece for the regime.',
  },
  {
    id: 'task-3',
    decreeQuote:
      '“No animal shall sleep in a bed WITH SHEETS.”',
    chapter: 6,
    question:
      'How does the regime ensure that the animals accept the nocturnal alteration of the Fourth Commandment?',
    options: [
      'By holding a transparent public referendum on the Council Green.',
      'By relying on the majority’s functional illiteracy and redefining "a bed" as any place to sleep, so only "sheets" count as a human invention.',
      'By burning down the Big Barn so no one can see the tarred wall.',
      'By inviting Mr. Jones to testify that beds are healthy.',
    ],
    correctIndex: 1,
    explanation:
      'Because most animals cannot read beyond a few letters, they cannot prove the text was altered; Squealer exploits this literacy gap alongside sophistry ("a pile of straw is a bed") to make Clover doubt her own memory.',
  },
];

export const WINDMILL_SIMULATOR_STAGES: WindmillSimulationStage[] = [
  {
    id: 'stage-blueprint',
    stageNumber: 1,
    chapterRange: 'Chapter 5',
    chapterNumber: 5,
    title: 'Phase I · Snowball’s Chalk Blueprints',
    promiseVsReality: 'Promise: Electric light, heated winter stalls, circular saws, and a 3-day workweek.',
    wallThicknessInches: 18,
    sailSpeedRpm: 12,
    weeklyWorkHours: 48,
    workerRationLevel: 85,
    electricStallsActive: true,
    structuralStatus: 'Blueprint',
    description:
      'Snowball draws intricate mechanical plans on the floor of the incubator shed using three manuals from Mr. Jones’s study. He envisions industrialization as a means to liberate animals from drudgery.',
    boxerRole:
      'Boxer listens intently to the debate before Napoleon’s nine dogs expel Snowball and Napoleon appropriates the project.',
  },
  {
    id: 'stage-first-build',
    stageNumber: 2,
    chapterRange: 'Chapter 6 (Spring–Autumn)',
    chapterNumber: 6,
    title: 'Phase II · Quarry Labour & First Construction',
    promiseVsReality: 'Reality: 60-hour workweeks, compulsory Sunday labour, and rations cut by 50% for refusers.',
    wallThicknessInches: 18,
    sailSpeedRpm: 18,
    weeklyWorkHours: 60,
    workerRationLevel: 65,
    electricStallsActive: false,
    structuralStatus: '18-in Masonry',
    description:
      'Lacking pickaxes and crowbars, the animals haul huge boulders up the quarry slope and drop them over the ledge to shatter them. The pigs supervise while moving into the Farmhouse.',
    boxerRole:
      'Boxer rises three-quarters of an hour early every morning to haul solo loads from the quarry, repeating: "I will work harder!"',
  },
  {
    id: 'stage-gale-collapse',
    stageNumber: 3,
    chapterRange: 'Chapter 6–7 (November–Winter)',
    chapterNumber: 7,
    title: 'Phase III · November Gale Collapse & 3-Foot Rebuild',
    promiseVsReality: 'Reality: Storm topples the 18-inch walls; Napoleon blames Snowball and orders 36-inch walls.',
    wallThicknessInches: 36,
    sailSpeedRpm: 0,
    weeklyWorkHours: 68,
    workerRationLevel: 42,
    electricStallsActive: false,
    structuralStatus: 'Collapsed',
    description:
      'A raging November gale topples the half-finished tower down to its foundation stones. Napoleon blames Snowball’s midnight sabotage and commands the animals to rebuild the walls three feet thick through the bitter winter.',
    boxerRole:
      'Through starvation and frost, Boxer’s physical strength holds the demoralized animals together after the Great Purge.',
  },
  {
    id: 'stage-dynamite',
    stageNumber: 4,
    chapterRange: 'Chapter 8 (Autumn)',
    chapterNumber: 8,
    title: 'Phase IV · Named "Napoleon Mill" & Dynamited',
    promiseVsReality: 'Reality: Completed after two years of toil, then blown to fragments by Frederick’s blasting powder.',
    wallThicknessInches: 36,
    sailSpeedRpm: 0,
    weeklyWorkHours: 72,
    workerRationLevel: 35,
    electricStallsActive: false,
    structuralStatus: 'Dynamited',
    description:
      'Completed in autumn and christened "Napoleon Mill," the three-foot walls withstand artillery until Mr. Frederick’s invading men pack blasting powder into a hole at the base and obliterate the structure.',
    boxerRole:
      'Wounded by a dozen pellets and with a split hoof, Boxer despairs that it will take another two years to haul the stones all over again.',
  },
  {
    id: 'stage-commercial',
    stageNumber: 5,
    chapterRange: 'Chapter 9–10 (Years Later)',
    chapterNumber: 10,
    title: 'Phase V · Commercial Corn-Milling for Profit',
    promiseVsReality: 'Final Outcome: No dynamos, no heated stalls, no 3-day week—used solely to mill corn for money.',
    wallThicknessInches: 36,
    sailSpeedRpm: 28,
    weeklyWorkHours: 76,
    workerRationLevel: 25,
    electricStallsActive: false,
    structuralStatus: 'Commercial Mill',
    description:
      'Years after Boxer dies building it, the completed Windmill contains no electrical dynamos at all. Instead, it is used to mill corn for handsome cash profits while the pigs build a second mill and live in luxury.',
    boxerRole:
      'Boxer has long since been sold to the knacker and forgotten by the new generation of animals.',
  },
];

export const QUIZ_ARENA_QUESTIONS: QuizArenaQuestion[] = [
  {
    id: 1,
    category: 'Events',
    chapter: 1,
    question:
      'In Chapter 1, what triggers the sudden interruption of the animals’ singing of Beasts of England?',
    options: [
      'Napoleon orders the dogs to clear the barn.',
      'Mr. Jones wakes up, believes there is a fox in the yard, and fires his shotgun into the barn wall.',
      'A violent November storm blows the barn doors off their hinges.',
      'Moses the raven begins preaching about Sugarcandy Mountain.',
    ],
    correctIndex: 1,
    explanation:
      'Awakened by the thunderous chorus, Mr. Jones seizes his gun and fires Number 6 shot into the darkness, burying pellets in the barn wall and scattering the animals to their stalls.',
  },
  {
    id: 2,
    category: 'Events',
    chapter: 2,
    question:
      'What immediate circumstance sparks the unplanned Rebellion on Midsummer Eve in Chapter 2?',
    options: [
      'Snowball receives a telegram from neighboring farms.',
      'Mr. Jones gets drunk at the Red Lion in Willingdon and leaves the animals unfed until the cows break into the store-shed.',
      'Mr. Pilkington invades Manor Farm with twenty men.',
      'Old Major leads a charge from the Big Barn.',
    ],
    correctIndex: 1,
    explanation:
      'Unlike the planned uprising the pigs were preparing for an uncertain future, the actual Rebellion erupts spontaneously when the starving cows horn open the feed-shed door.',
  },
  {
    id: 3,
    category: 'Propaganda',
    chapter: 3,
    question:
      'What ultimate threat does Squealer use in Chapter 3 to silence objections over the pigs taking the milk and windfall apples?',
    options: [
      '“Surely, comrades, you do not want Jones back?”',
      '“Whoever complains will be sent to Foxwood Farm.”',
      '“The Windmill will never generate electricity if you complain.”',
      '“Old Major wrote in his diary that only pigs may eat apples.”',
    ],
    correctIndex: 0,
    explanation:
      'Threatening that any dissent will bring Mr. Jones back becomes Squealer’s most reliable rhetorical weapon throughout the early and middle chapters.',
  },
  {
    id: 4,
    category: 'Symbolism',
    chapter: 3,
    question:
      'What do the hoof and horn painted on Animal Farm’s green flag in Chapter 3 represent—and what happens to them in Chapter 10?',
    options: [
      'They represent the Republic of the Animals (paralleling the Hammer and Sickle), and in Chapter 10 they are erased so the flag is plain green.',
      'They represent Mr. Pilkington’s coat of arms, and in Chapter 10 they are painted gold.',
      'They represent Boxer and Clover, and in Chapter 10 they are moved to the Farmhouse roof.',
      'They represent Sugarcandy Mountain, and in Chapter 10 Moses carries the flag away.',
    ],
    correctIndex: 0,
    explanation:
      'While the green cloth represents the green fields of England, the white hoof and horn symbolize the future Republic of the Animals; Napoleon abolishes the emblem in Chapter 10 to appease his human guests.',
  },
  {
    id: 5,
    category: 'Events',
    chapter: 5,
    question:
      'Where did Napoleon obtain the nine ferocious guard dogs that expel Snowball in Chapter 5?',
    options: [
      'He bought them from Mr. Whymper in Willingdon.',
      'They were the nine puppies born to Jessie and Bluebell in Chapter 3, whom Napoleon took into the harness-room loft to rear in secret.',
      'They were stray hounds left behind by Mr. Jones after the Battle of the Cowshed.',
      'Mr. Frederick sent them as a gift during the timber negotiations.',
    ],
    correctIndex: 1,
    explanation:
      'In Chapter 3, Napoleon took Jessie and Bluebell’s nine weaned puppies into the loft under the pretext of "educating" them, creating a personal secret police force.',
  },
  {
    id: 6,
    category: 'Commandments',
    chapter: 6,
    question:
      'Which Commandment is the very first to be secretly altered with white paint on the tarred barn wall in Chapter 6?',
    options: [
      'The Fifth Commandment ("No animal shall drink alcohol").',
      'The Fourth Commandment ("No animal shall sleep in a bed" → "with sheets").',
      'The Sixth Commandment ("No animal shall kill any other animal").',
      'The First Commandment ("Whatever goes upon two legs is an enemy").',
    ],
    correctIndex: 1,
    explanation:
      'When the pigs move into the Farmhouse in Chapter 6, Squealer adds the words "with sheets" to the Fourth Commandment and convinces Clover that a bed without sheets is merely a pile of straw.',
  },
  {
    id: 7,
    category: 'Events',
    chapter: 7,
    question:
      'How do the hens resist Napoleon’s order to surrender four hundred eggs a week in Chapter 7, and how does Napoleon crush their protest?',
    options: [
      'They fly up to the rafters so their eggs smash on the floor; Napoleon stops their rations completely until nine hens die of starvation.',
      'They hide their eggs in the orchard; Napoleon burns down the hen-houses.',
      'They flee to Pinchfield Farm; Napoleon sends the sheep after them.',
      'They refuse to lay eggs; Squealer replaces them with ducks.',
    ],
    correctIndex: 0,
    explanation:
      'In the first internal strike since Jones’s expulsion, the hens smash their eggs from the rafters for five days until starvation forces them to capitulate; the nine dead hens are falsely reported to have died of coccidiosis.',
  },
  {
    id: 8,
    category: 'Commandments',
    chapter: 8,
    question:
      'In Chapter 8, what incident at midnight precedes the animals discovering that the Fifth Commandment now reads "No animal shall drink alcohol TO EXCESS"?',
    options: [
      'A loud crash at the foot of the barn wall where Squealer is found sprawling beside a broken ladder, a lantern, and a pot of white paint.',
      'A visit from Mr. Pilkington bringing bottles of wine.',
      'Moses the raven knocking over a bucket of tar.',
      'A thunderstorm striking the barn roof.',
    ],
    correctIndex: 0,
    explanation:
      'In one of the novel’s sharpest moments of dramatic irony, none of the animals—except Benjamin—realize why Squealer was on a ladder with white paint at midnight.',
  },
  {
    id: 9,
    category: 'Propaganda',
    chapter: 9,
    question:
      'What was the purpose of the weekly "Spontaneous Demonstrations" instituted when Animal Farm was proclaimed a Republic in Chapter 9?',
    options: [
      'To allow the animals to vote on weekly work schedules.',
      'To distract the hungry animals from their empty stomachs with military parades, songs, poems, and speeches celebrating Napoleon.',
      'To train the horses for the Battle of the Windmill.',
      'To welcome human tourists from Willingdon.',
    ],
    correctIndex: 1,
    explanation:
      'Although called "Spontaneous," attendance was mandatory; the sheep drowned out any complaints while the pageantry temporarily made the animals forget their hunger.',
  },
  {
    id: 10,
    category: 'Events',
    chapter: 9,
    question:
      'Who is the only animal who reads the lettering on the side of the van taking Boxer away in Chapter 9 and alerts the others that it belongs to a horse slaughterer?',
    options: [
      'Clover',
      'Muriel',
      'Benjamin the donkey',
      'Moses the raven',
    ],
    correctIndex: 2,
    explanation:
      'Breaking his lifelong detachment for the first and only time, Benjamin gallops from the stables braying at the top of his lungs and reads "Alfred Simmonds, Horse Slaughterer and Glue Boiler" aloud.',
  },
  {
    id: 11,
    category: 'Commandments',
    chapter: 10,
    question:
      'What single two-line inscription replaces all Seven Commandments on the tarred barn wall in Chapter 10?',
    options: [
      '“FOUR LEGS GOOD, TWO LEGS BETTER.”',
      '“NAPOLEON IS ALWAYS RIGHT / I WILL WORK HARDER.”',
      '“ALL ANIMALS ARE EQUAL / BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS.”',
      '“LONG LIVE MANOR FARM / DEATH TO SNOWBALL.”',
    ],
    correctIndex: 2,
    explanation:
      'Every original law is erased and replaced by the single paradoxical maxim that legalizes the pigs’ absolute superiority.',
  },
  {
    id: 12,
    category: 'Symbolism',
    chapter: 10,
    question:
      'In the final paragraph of Chapter 10, what triggers the violent quarrel between Napoleon and Mr. Pilkington at the Farmhouse card table?',
    options: [
      'A disagreement over the price of timber.',
      'Napoleon and Mr. Pilkington each play an Ace of Spades simultaneously, revealing that both sides are cheating.',
      'Mr. Frederick breaks into the dining room.',
      'The sheep break the dining-room window.',
    ],
    correctIndex: 1,
    explanation:
      'As both leaders play the Ace of Spades at the same instant, their temporary toast dissolves into mutual suspicion and shouting—leaving the animals outside unable to tell pig from man.',
  },
];

