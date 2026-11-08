import { ChapterMeta } from '@/types/story';

export const CHAPTERS: ChapterMeta[] = [
  // =========================================================================
  // CHAPTER 1
  // =========================================================================
  {
    id: 'chapter-1',
    number: 1,
    title: 'The Speech of Old Major',
    subtitle: 'A revolutionary dream inside the lantern-lit barn',
    farmState: 'hope',
    readingTime: 11,
    contextualIntro:
      'Set on Manor Farm near Willingdon, England, the opening chapter introduces the drunken neglect of Mr. Jones, the hierarchy and personalities of the farm animals, and the midnight assembly where Old Major articulates the critique of human exploitation that will become Animalism.',
    synopsis:
      'After Mr. Jones stumbles to bed drunk, the animals of Manor Farm gather inside the Big Barn to hear Old Major, the prize twelve-year-old Middle White boar. He diagnoses humanity as the sole parasite upon animal labour, warns them never to resemble Man, and teaches them the anthem "Beasts of England."',
    keyEvents: [
      'Mr. Jones locks the henhouses drunkenly, leaving the pop-holes open before retiring to bed',
      'The animals assemble in the Big Barn by species: dogs, pigs, hens, pigeons, sheep, cows, Boxer, Clover, Muriel, Benjamin, Mollie, and the cat',
      'Old Major delivers his address condemning human tyranny and calls for a future Rebellion',
      'The assembly votes overwhelmingly that wild rats and rabbits are comrades',
      'Old Major teaches the stirring anthem "Beasts of England" before Mr. Jones fires his shotgun into the barn wall',
    ],
    characters: ['Old Major', 'Boxer', 'Clover', 'Benjamin', 'Mollie', 'Moses', 'Mr. Jones'],
    characterIds: ['old-major', 'boxer', 'clover', 'benjamin', 'mollie', 'moses', 'dogs', 'sheep', 'hens-and-cows', 'mr-jones'],
    themes: ['Idealism & Utopian Vision', 'Exploitation of Labour', 'Solidarity & Brotherhood'],
    symbolismAnalysis:
      'The seating arrangement inside the Big Barn subtly foreshadows the future social hierarchy of the farm: the pigs and dogs immediately claim the straw directly in front of the raised platform, while Clover instinctively uses her foreleg to shelter orphaned ducklings—an emblem of the egalitarian compassion the revolution promises but ultimately betrays.',
    equalityIndex: 100,
    unlocked: true,
    sections: [
      {
        id: 'ch1-sec1',
        heading: 'I. Lantern Light Across Manor Farm',
        epigraph: 'Word had gone round during the day that Old Major had had a strange dream.',
        paragraphs: [
          'Night falls over Manor Farm with Mr. Jones lurching across the yard behind the unsteady ring of his lantern. Having drunk too deeply at the Red Lion in Willingdon, he bolts the hen-houses while forgetting to close the pop-holes, kicks off his boots at the scullery door, draws a final glass of beer from the barrel, and climbs upstairs where Mrs. Jones is already asleep.',
          'The instant the bedroom window goes dark, a quiet rustling awakens every stall and roost on the farm. Word had passed from animal to animal since morning that Old Major—the twelve-year-old prize Middle White boar exhibited under the name "Willingdon Beauty"—had experienced a singular dream and wished to share it before his life drew to a close. Such is the universal respect Major commands that not a single creature hesitates to sacrifice an hour of sleep.',
          'At the far end of the Big Barn, beneath a hanging lantern, Old Major rests upon a raised bed of straw. Though stout with age and bearing uncut tushes, his expression remains wise and benevolent. One by one, the animals file in: first the three dogs—Bluebell, Jessie, and Pincher—followed by the pigs, who settle into the straw right before the dais. Hens perch along the windowsills, pigeons flutter to the rafters, and the cows and sheep recline behind the pigs chewing the cud.',
        ],
      },
      {
        id: 'ch1-sec2',
        heading: 'II. The Gathering of the Flock',
        paragraphs: [
          'The two massive cart-horses, Boxer and Clover, enter side by side, placing their great hairy hooves down with painstaking gentleness lest any small creature lie hidden in the straw. Clover is a stout, motherly mare approaching middle life whose figure never quite recovered after her fourth foal. Boxer stands nearly eighteen hands high—as strong as any two ordinary horses combined—marked by a white stripe down his nose. Though not of rapid wit, his steadiness of character and prodigious capacity for work earn him universal admiration.',
          'Behind the horses come Muriel, the white goat, and Benjamin, the oldest animal on the farm and the most cantankerous. Benjamin rarely speaks, and when he does, it is only to remark cynically that while God gave him a tail to keep off the flies, he would sooner have had neither tail nor flies. Alone among the animals, he never laughs, yet beneath his stoic exterior he is deeply devoted to Boxer.',
          'When a motherless brood of ducklings files in cheeping feebly for safety, Clover curves her great foreleg into a protective barrier around them, where they nestle down and fall asleep. At the last moment Mollie, the vain white mare who pulls Mr. Jones’s trap, minces in chewing a lump of sugar and tossing her mane to display the crimson ribbons braided into it. The cat squeezes between Boxer and Clover, purring throughout the meeting without hearing a word. Only Moses, the tame raven who sleeps behind the back door, is absent.',
        ],
      },
      {
        id: 'ch1-sec3',
        heading: 'III. The Diagnosis of Human Tyranny',
        paragraphs: [
          'Clearing his throat, Old Major addresses the assembly as "Comrades." Knowing his life is nearing its end, he feels bound to pass on the conclusions of his long years of solitary reflection. He asks them to confront the plain truth of their existence in England: from the day an animal passes its first year, it knows neither leisure nor liberty. They are fed only enough to keep breath in their bodies, driven to the last atom of their strength, and slaughtered the very hour their usefulness fades.',
          'Is this misery caused by the poverty of the land? No, Major declares—the soil of England is fertile and its climate generous, capable of supporting many times its current population in comfort and dignity. The sole reason animals live in slavery is that human beings steal nearly the whole produce of their toil. Man, he tells them, is the only creature who consumes without producing: he neither gives milk, nor lays eggs, nor has the strength to pull the plough or speed to catch a rabbit, yet he sets himself up as lord over all animals.',
          'Major turns directly to his listeners. He asks the cows how many thousands of gallons of milk they yielded over the past year—every drop poured down the throats of their enemies instead of nourishing sturdy calves. He asks the hens how many hundreds of eggs went to market solely to put money into Jones’s pocket. He asks Clover where the four foals she bore have gone—each sold at a year old, never to be seen again. And he warns the young porkers that within a year they will scream their lives out at the butcher’s block, while Boxer himself, on the very day his great muscles fail, will be sold to the knacker to be boiled down for foxhounds.',
        ],
      },
      {
        id: 'ch1-sec4',
        heading: 'IV. The Vote on Comradeship & The Seven Prohibitions',
        paragraphs: [
          'The remedy, Old Major proclaims, is Rebellion. Whether it arrives in a week or in a hundred years, they must work night and day for the overthrow of the human race and pass that duty to future generations. Just then, an uproar breaks out: four large rats have crept from their holes to listen, and the dogs spring toward them. Major raises his trotter for silence and calls for a democratic vote on a fundamental question: "Are wild creatures such as rats and rabbits our friends or our enemies?"',
          'The assembly votes at once, deciding by an overwhelming majority that rats are comrades. Only four dissent: the three dogs and the cat, who is subsequently noticed to have voted on both sides. Satisfied, Major delivers his solemn warning for the future: in fighting against Man, animals must never come to resemble him or adopt his vices. No animal must ever live in a house, sleep in a bed, wear clothes, drink alcohol, smoke tobacco, touch money, or engage in trade—and above all, no animal must ever tyrannize over or kill its own kind. Weak or strong, clever or simple, all animals are equal.',
        ],
      },
      {
        id: 'ch1-sec5',
        heading: 'V. The Anthem of "Beasts of England"',
        paragraphs: [
          'Finally, Major recounts his dream of an earth after humanity has vanished—a dream that brought back to his memory a forgotten song sung by his mother and the sows in his infancy. Though his voice is hoarse, he begins to sing "Beasts of England," a stirring melody that foretells a golden future when nose-rings, harnesses, bits, spurs, and cracking whips shall vanish forever, and the fruitful fields of wheat, barley, oats, and hay shall belong to beasts alone.',
          'The song throws the barn into rapturous excitement. Within minutes, the cleverer animals know every verse by heart, and soon the entire farm bursts into "Beasts of England" in thunderous unison—cows lowing, dogs whining, sheep bleating, horses whinnying, and ducks quacking through five consecutive repetitions.',
          'The uproar awakens Mr. Jones, who leaps from bed convinced a fox is in the yard. Seizing the shotgun from the corner of his bedroom, he fires a charge of number 6 shot into the darkness. As the pellets bury themselves in the timber wall of the barn, the assembly scatters hurriedly to their stalls and perches, and within moments the farm appears fast asleep.',
        ],
      },
    ],
    checkpoint: {
      question:
        'During Old Major’s speech in Chapter 1, what solemn warning does he give the animals regarding their future victory over Man?',
      options: [
        'They must immediately build a windmill to generate electrical power.',
        'They must never come to resemble Man or adopt his vices such as living in houses, sleeping in beds, drinking alcohol, or engaging in trade.',
        'They must appoint the Berkshire boars as permanent presidents of the farm.',
        'They must negotiate trade treaties with neighboring farms Foxwood and Pinchfield.',
      ],
      correctIndex: 1,
      explanation:
        'Old Major explicitly warns that in overthrowing Man, animals must never adopt human habits—living in a house, sleeping in a bed, wearing clothes, drinking alcohol, touching money, or tyrannizing over their own kind.',
    },
  },

  // =========================================================================
  // CHAPTER 2
  // =========================================================================
  {
    id: 'chapter-2',
    number: 2,
    title: 'The Rebellion',
    subtitle: 'Manor Farm becomes Animal Farm',
    farmState: 'rebellion',
    readingTime: 12,
    contextualIntro:
      'Following Old Major’s death in early March, the pigs codify his vision into the doctrine of Animalism. When Mr. Jones’s drunkenness leaves the animals unfed on Midsummer’s Eve, a spontaneous uprising expels the humans and establishes the Seven Commandments.',
    synopsis:
      'Snowball, Napoleon, and Squealer organize secret barn meetings to teach Animalism. On Midsummer’s Eve, starving animals break into the store-shed and drive Mr. Jones and his men off the property. They burn the instruments of slavery, christen the property Animal Farm, and inscribe the Seven Commandments—though five buckets of milk vanish that very first evening.',
    keyEvents: [
      'Old Major dies peacefully in his sleep and is buried at the foot of the orchard',
      'Snowball, Napoleon, and Squealer formulate Animalism and counter Moses’s tales of Sugarcandy Mountain',
      'Unfed on Midsummer’s Eve, the animals break into the feed bins and chase Jones and his four men out the gate',
      'Harnesses, whips, nose-rings, and ribbons are burned; the Farmhouse is declared a public museum',
      'Snowball paints "ANIMAL FARM" on the gate and inscribes the Seven Commandments on the tarred barn wall',
      'Five buckets of frothy milk disappear while the animals begin the hay harvest',
    ],
    characters: ['Snowball', 'Napoleon', 'Squealer', 'Boxer', 'Clover', 'Mollie', 'Moses', 'Mr. Jones'],
    characterIds: ['snowball', 'napoleon', 'squealer', 'boxer', 'clover', 'mollie', 'moses', 'hens-and-cows', 'mr-jones'],
    themes: ['Spontaneous Uprising', 'Constitutional Founding', 'The First Seed of Inequality'],
    symbolismAnalysis:
      'The burning of whips, nosebags, and ribbons symbolizes the rejection of external instruments of servitude, yet the disappearance of the five buckets of milk at the end of Chapter 2 reveals that an internal class division has already begun on the very first day of liberation.',
    equalityIndex: 92,
    unlocked: true,
    sections: [
      {
        id: 'ch2-sec1',
        heading: 'I. The Doctrine of Animalism',
        paragraphs: [
          'Three nights after his address, Old Major dies peacefully in his sleep and is buried at the foot of the orchard. Throughout the spring, the task of organizing and educating the farm falls naturally to the pigs, who are recognized as the cleverest of the animals. Foremost among them are two young boars Mr. Jones had been breeding for sale: Napoleon, a large, fierce-looking Berkshire boar who speaks little but has a reputation for getting his own way; and Snowball, a vivacious, inventive pig who is quicker in speech and imagination. Alongside them works Squealer, a plump porker with twinkling eyes and a shrill voice who skips from side to side and can argue so persuasively that the animals say he could turn black into white.',
          'Together, these three elaborate Old Major’s teachings into a complete system of thought named Animalism. Several nights a week they hold secret meetings in the barn, though at first they encounter apathy and confusion. Some animals speak of a duty of loyalty to "Master" Jones, while Mollie asks anxiously whether there will still be sugar and ribbons after the Rebellion—prompting Snowball to reply sternly that ribbons are the badge of slavery.',
          'An even harder struggle is countering the tales of Moses, the tame raven, who claims to know of a paradise beyond the clouds called Sugarcandy Mountain where clover is always in season and linseed cake grows on the hedges. Against such distractions, the pigs’ most faithful disciples are Boxer and Clover, who absorb everything they are taught, pass it on by simple arguments, and never miss a meeting.',
        ],
      },
      {
        id: 'ch2-sec2',
        heading: 'II. Midsummer’s Eve & The Expulsion of Jones',
        paragraphs: [
          'The Rebellion arrives far sooner and more easily than anyone expected. Disheartened after losing money in a lawsuit, Mr. Jones has taken to lounging in his kitchen Windsor chair drinking whiskey and feeding Moses beer-soaked crusts, while his dishonest men neglect the hedges, roofs, and fields.',
          'On Midsummer’s Eve, a Saturday in June, Mr. Jones goes into Willingdon and drinks so heavily at the Red Lion that he does not return until midday Sunday. The farmhands milk the cows at dawn and depart to go rabbiting without feeding the livestock. Returning home, Jones falls asleep on the drawing-room sofa with the *News of the World* over his face. By evening, the animals have stood the hunger as long as they can.',
          'A cow butts open the door of the store-shed with her horn, and the starving animals begin helping themselves from the bins. Awakened by the noise, Mr. Jones and his four men rush in lashing out in every direction with whips. Without any prior plan, the famished animals fling themselves upon their tormentors in unison. Terrified to see creatures they had always thrashed suddenly kicking and butting from all sides, Jones and his men lose control and bolt down the cart-track toward the main road. Mrs. Jones hurries out a side path with a carpet bag as Moses flaps croaking after her, and the animals slam the five-barred gate behind their former masters.',
        ],
      },
      {
        id: 'ch2-sec3',
        heading: 'III. The Bonfire of Servitude & The Farmhouse Museum',
        paragraphs: [
          'Hardly believing their triumph, the animals gallop around the boundaries of the property before racing back to the buildings to wipe out every trace of Jones’s reign. Breaking open the harness-room, they fling the bits, nose-rings, dog-chains, and cruel knives down the well, and hurl the reins, halters, blinkers, nosebags, and whips onto a roaring bonfire in the yard. Snowball tosses the market-day ribbons into the flames as well, declaring that all animals should go naked—whereupon Boxer fetches his small summer straw hat and flings it onto the fire.',
          'At dawn the next morning, the animals rush to the top of the pasture knoll to gaze across the ploughland, hayfield, orchard, pool, and spinney in the clear morning light, rolling in the summer dew in ecstasy that every inch is now their own. Returning to the Farmhouse, Snowball and Napoleon butt open the door and lead the animals on tiptoe through the rooms. Gazing in hushed awe at the feather mattresses, looking-glasses, horsehair sofa, and Brussels carpets, they discover Mollie lingering in the bedroom holding a blue ribbon from Mrs. Jones’s dressing-table against her shoulder.',
          'Reproaching her sharply, they carry the kitchen hams outside for burial, while Boxer stoves in the scullery beer barrel with a kick of his hoof. A unanimous resolution is passed on the spot: the Farmhouse shall be preserved as a museum, and no animal must ever live within its walls.',
        ],
      },
      {
        id: 'ch2-sec4',
        heading: 'IV. The Seven Commandments & The Vanishing Milk',
        paragraphs: [
          'After breakfast, Snowball and Napoleon reveal that during the past three months the pigs have taught themselves to read and write from an old spelling book of Mr. Jones’s children. Marching down to the five-barred gate, Snowball grips a brush between the knuckles of his trotter, paints out "MANOR FARM," and inscribes "ANIMAL FARM" in its place.',
          'Returning to the Big Barn, they set a ladder against the tarred end wall. While Squealer holds the paint-pot a few rungs below, Snowball climbs up and inscribes the Seven Commandments in great white letters legible thirty yards away: (1) Whatever goes upon two legs is an enemy; (2) Whatever goes upon four legs, or has wings, is a friend; (3) No animal shall wear clothes; (4) No animal shall sleep in a bed; (5) No animal shall drink alcohol; (6) No animal shall kill any other animal; (7) All animals are equal.',
          'Just as Snowball calls them to the hayfield to begin the harvest, the three cows set up a loud lowing, their udders bursting after twenty-four hours without milking. The pigs fetch buckets and milk them with their trotters, filling five pails with frothy, creamy milk. When someone asks what will become of it, Napoleon steps directly in front of the buckets and cries, "Never mind the milk, comrades! That will be attended to. The harvest is more important!" Yet when the animals return from the hayfield that evening, it is noticed that the milk has disappeared.',
        ],
      },
    ],
    checkpoint: {
      question:
        'What unanimous resolution do the animals pass immediately after inspecting the interior of Mr. Jones’s Farmhouse in Chapter 2?',
      options: [
        'The Farmhouse should be burned down along with the harnesses and whips.',
        'The Farmhouse should be preserved as a museum, and no animal must ever live there.',
        'The Farmhouse should serve as the private quarters for the pigs and dogs.',
        'The Farmhouse should be rented to Mr. Whymper to pay for grain.',
      ],
      correctIndex: 1,
      explanation:
        'After walking on tiptoe through the rooms, the animals unanimously resolve that the Farmhouse shall be preserved as a museum and that no animal must ever live there.',
    },
  },

  // =========================================================================
  // CHAPTER 3
  // =========================================================================
  {
    id: 'chapter-3',
    number: 3,
    title: 'The New Society',
    subtitle: 'Golden harvests and the quiet claiming of apples',
    farmState: 'productivity',
    readingTime: 11,
    contextualIntro:
      'In the first summer of self-rule, the animals achieve a record harvest through cooperative labour. Yet subtle divisions emerge between manual workers and porcine "brainworkers," culminating in the seclusion of nine puppies and Squealer’s defense of the pigs’ monopoly over milk and apples.',
    synopsis:
      'Led by Boxer’s tireless strength and the pigs’ cleverness, the animals gather the largest harvest in the farm’s history. Sundays feature flag-raising ceremonies and democratic Meetings, while Snowball forms committees and literacy classes. Meanwhile, Napoleon secretly sequesters nine puppies, and Squealer persuades the animals that the pigs must consume all milk and windfall apples to prevent Mr. Jones from returning.',
    keyEvents: [
      'The animals complete the biggest hay harvest the farm has ever seen in two days’ less time than Jones',
      'Boxer adopts his personal motto "I will work harder!" and volunteers early morning labour',
      'Sunday ceremonies hoist the green Hoof-and-Horn flag and convene the democratic Meeting',
      'Literacy classes reveal sharp differences; Snowball distills Animalism into "Four legs good, two legs bad"',
      'Napoleon takes Jessie and Bluebell’s nine weaned puppies into seclusion in the harness-room loft',
      'Squealer justifies the pigs’ exclusive consumption of milk and orchard apples as necessary for "brainwork"',
    ],
    characters: ['Boxer', 'Snowball', 'Napoleon', 'Squealer', 'Clover', 'Benjamin', 'Mollie'],
    characterIds: ['boxer', 'snowball', 'napoleon', 'squealer', 'clover', 'benjamin', 'mollie', 'dogs', 'sheep'],
    themes: ['Manual vs. Intellectual Labour', 'Literacy & Political Power', 'Fear-Based Persuasion'],
    symbolismAnalysis:
      'The green flag painted by Snowball from Mrs. Jones’s tablecloth represents the green fields of England, while the white hoof and horn signify the future Republic of the Animals. Beneath this banner, however, the appropriation of milk and apples establishes that equality is already being redefined around the needs of the ruling caste.',
    equalityIndex: 80,
    unlocked: true,
    sections: [
      {
        id: 'ch3-sec1',
        heading: 'I. The Great Summer Harvest',
        paragraphs: [
          'Throughout the summer the animals toil and sweat to bring in the hay, overcoming the obstacle that every farm implement had been designed for human hands. While the pigs do not perform physical labour themselves, they direct and supervise the others, calling out "Gee up, comrade!" or "Whoa back, comrade!" as Boxer and Clover pull the cutter and horse-rake without bit or rein. Even the ducks and hens carry tiny wisps of hay in their beaks.',
          'They finish the harvest two days faster than Jones and his men had ever managed, bringing in the largest crop the farm has ever seen without a single stolen mouthful. When the corn is harvested later in the season, they tread it out in the ancient fashion and blow away the chaff with their breath. Every mouthful of food tastes sweeter because it is truly their own, produced by themselves and for themselves.',
          'Boxer becomes the admiration of the entire pasture. Having arranged with a young cockerel to wake him half an hour before anyone else, he volunteers where the work is hardest and answers every setback with his personal motto: "I will work harder!" Only Mollie shirks early claiming a stone in her hoof, while the cat vanishes during working hours only to purr affectionately at meal-times, and old Benjamin works at his exact accustomed pace, remarking cryptically that "Donkeys live a long time. None of you has ever seen a dead donkey."',
        ],
      },
      {
        id: 'ch3-sec2',
        heading: 'II. Sunday Ceremonies & The Hoof and Horn',
        paragraphs: [
          'On Sundays there is no work. After a late breakfast, the animals observe a weekly ceremony in the farmhouse garden. Snowball has painted a white hoof and horn upon an old green tablecloth of Mrs. Jones’s—the green representing the fields of England, and the hoof and horn signifying the future Republic of the Animals.',
          'After hoisting the flag, the animals troop into the Big Barn for the general assembly known as the Meeting, where the coming week’s work is planned and resolutions are debated. Though all animals vote, only the pigs put forward resolutions. Snowball and Napoleon dominate the floor, yet it is noticed that whatever suggestion one makes, the other can be counted on to oppose—even arguing stormily over the retiring ages for each species in the promised pasture behind the orchard.',
        ],
      },
      {
        id: 'ch3-sec3',
        heading: 'III. Committees, Literacy & "Four Legs Good, Two Legs Bad"',
        paragraphs: [
          'Setting aside the harness-room as their headquarters, the pigs study blacksmithing and carpentering from books, while Snowball throws himself into organizing Animal Committees: the Egg Production Committee for the hens, the Clean Tails League for the cows, the Wild Comrades’ Re-education Committee for the rats and rabbits, and the Whiter Wool Movement for the sheep.',
          'While the committees soon falter, the reading and writing classes achieve notable results. By autumn, the pigs read and write fluently; the dogs read fairly well but care only for the Seven Commandments; Muriel the goat reads scraps of newspaper aloud in the evenings; and Benjamin reads as well as any pig but declares there is nothing worth reading. Clover learns the alphabet but cannot join letters into words, while Boxer struggles mightily to trace A, B, C, D in the dust with his great hoof, forgetting them whenever he tries to learn E, F, G, H. Mollie learns only the six letters spelling her own name.',
          'Because the sheep, hens, and ducks cannot memorize the Seven Commandments, Snowball distills the essence of Animalism into a single maxim inscribed in large letters above the Commandments: "FOUR LEGS GOOD, TWO LEGS BAD." Once he reassures the birds that a wing is an organ of propulsion rather than manipulation—and therefore counts as a leg—the sheep develop such a passion for the slogan that they lie in the meadow bleating it for hours on end.',
        ],
      },
      {
        id: 'ch3-sec4',
        heading: 'IV. The Secluded Puppies & The Mystery of the Apples',
        paragraphs: [
          'Taking no interest in Snowball’s committees, Napoleon declares that the education of the young matters far more than anything done for adults. When Jessie and Bluebell give birth to nine sturdy puppies after the hay harvest, Napoleon takes them from their mothers as soon as they are weaned, carrying them up a ladder into the harness-room loft where they are kept in such complete seclusion that the farm soon forgets their existence.',
          'Soon afterward, the mystery of the missing milk is solved: it is mixed every day into the pigs’ mash. When the orchard apples ripen and windfalls litter the grass, an order goes forth that all apples are to be collected and brought to the harness-room for the exclusive use of the pigs. Even Snowball and Napoleon are in complete agreement on this point.',
          'Sent to quiet the animals’ murmurs, Squealer skips from side to side and pleads with them: the pigs do not take milk and apples out of selfishness—indeed, many dislike them—but because Science has proved they contain substances essential to the health of "brainworkers." If the pigs failed in their duty, he cries, "Jones would come back! Yes, Jones would come back!" Certain above all else that they do not want Jones back, the animals agree without further protest that the milk and the entire apple crop shall be reserved for the pigs alone.',
        ],
      },
    ],
    checkpoint: {
      question:
        'How does Squealer persuade the animals in Chapter 3 to accept that all milk and apples must be reserved exclusively for the pigs?',
      options: [
        'He promises that the excess apples will be sold to build a veterinary hospital.',
        'He claims that Science proves milk and apples are essential for the pigs’ "brainwork," and warns that if the pigs fail in their duty, Mr. Jones will come back.',
        'He shows them a written will left behind by Old Major.',
        'He offers double corn rations to the horses and sheep in exchange.',
      ],
      correctIndex: 1,
      explanation:
        'Squealer combines pseudo-scientific authority ("proved by Science") with the ultimate appeal to fear ("Jones would come back!"), silencing any objection from the animals.',
    },
  },

  // =========================================================================
  // CHAPTER 4
  // =========================================================================
  {
    id: 'chapter-4',
    number: 4,
    title: 'The Battle of the Cowshed',
    subtitle: 'Defending the pasture against human reconquest',
    farmState: 'conflict',
    readingTime: 10,
    contextualIntro:
      'As carrier pigeons spread word of Animal Farm across the countryside and the tune of "Beasts of England" stirs unrest on neighboring estates, Mr. Jones launches an armed attempt to recapture the farm—testing the animals’ solidarity and Snowball’s military leadership.',
    synopsis:
      'Alarmed by the spread of "Beasts of England," neighboring farmers Mr. Pilkington of Foxwood and Mr. Frederick of Pinchfield circulate dark rumours about Animal Farm. In October, Jones and a band of men march through the gate with sticks and a shotgun. Executing a classic ambush studied from Julius Caesar’s campaigns, Snowball and Boxer rout the invaders in the Battle of the Cowshed.',
    keyEvents: [
      'Pigeons spread news of the Rebellion; "Beasts of England" is sung across the countryside',
      'Neighbors Mr. Pilkington of Foxwood and Mr. Frederick of Pinchfield spread propaganda against Animal Farm',
      'In early October, Jones and men from Foxwood and Pinchfield invade with sticks and a gun',
      'Snowball leads a three-stage feigned retreat and ambush into the yard',
      'Wounded by buckshot, Snowball knocks Jones down while Boxer rears up and stuns a stable-lad',
      'Snowball and Boxer are awarded "Animal Hero, First Class"; Jones’s gun is mounted by the flagstaff',
    ],
    characters: ['Snowball', 'Boxer', 'Mollie', 'Benjamin', 'Mr. Jones', 'Mr. Pilkington', 'Mr. Frederick'],
    characterIds: ['snowball', 'boxer', 'mollie', 'benjamin', 'sheep', 'mr-jones', 'mr-pilkington', 'mr-frederick'],
    themes: ['Revolutionary Solidarity', 'Tactical Defense', 'Patriotic Commemoration'],
    symbolismAnalysis:
      'The Battle of the Cowshed parallels the Allied intervention and Civil War following the 1917 Revolution. Crucial for later chapters is the undeniable eyewitness reality of Snowball’s bravery—charging straight into Jones’s gunfire—which Squealer will later brazenly rewrite into treason.',
    equalityIndex: 76,
    unlocked: true,
    sections: [
      {
        id: 'ch4-sec1',
        heading: 'I. Pigeons Across the Countryside',
        paragraphs: [
          'By late summer, news of what occurred on Animal Farm has spread across half the county. Every day Snowball and Napoleon dispatch flights of pigeons to mingle with the livestock on neighboring estates, tell the story of the Rebellion, and teach them the tune of "Beasts of England."',
          'While Mr. Jones sits in the taproom of the Red Lion at Willingdon complaining of his expulsion, the owners of the two adjoining farms watch with growing unease. Foxwood is a large, neglected, old-fashioned estate owned by Mr. Pilkington, an easy-going gentleman farmer devoted to fishing and hunting. Pinchfield is smaller and better kept, owned by Mr. Frederick, a tough, shrewd man perpetually involved in lawsuits and notorious for driving hard bargains. Though the two men dislike each other intensely, both are terrified that their own animals will learn too much.',
          'At first Pilkington and Frederick pretend to laugh the Rebellion to scorn, predicting the animals will starve within a fortnight. When the farm instead prospers, they spread lurid tales that the animals practice cannibalism and torture one another with red-hot horseshoes. Yet the rumours of a farm without masters—and the irrepressible melody of "Beasts of England" whistled by blackbirds in the hedges and cooed by pigeons in the elms—send a wave of rebelliousness through the countryside.',
        ],
      },
      {
        id: 'ch4-sec2',
        heading: 'II. The October Invasion & Snowball’s Strategy',
        paragraphs: [
          'Early in October, once the corn is cut and stacked, a flight of pigeons whirls into the yard with urgent news: Mr. Jones and his four men, accompanied by half a dozen farmhands from Foxwood and Pinchfield, have entered the five-barred gate and are marching up the cart-track carrying heavy sticks, with Jones in the lead holding a shotgun.',
          'The attack has long been anticipated. Snowball, who has closely studied an old book of Julius Caesar’s campaigns found in the Farmhouse, takes command of the defensive operations and stations every animal at its post within two minutes.',
          'As the men approach the buildings, Snowball launches his first skirmishing wave: thirty-five pigeons swoop overhead while the geese rush from behind the hedge to peck viciously at the men’s calves. Driving the geese back with their sticks, the men face the second line—Muriel, Benjamin, and all the sheep led by Snowball himself, who prod and butt them from every side until Snowball gives a sudden squeal for retreat. Turning in apparent flight, the animals dash back through the gateway into the yard.',
        ],
      },
      {
        id: 'ch4-sec3',
        heading: 'III. The Ambush in the Cowshed',
        paragraphs: [
          'Shouting in triumph at what they mistake for a rout, the men rush into the yard in disorder—walking straight into Snowball’s trap. Concealed inside the cowshed, the three horses, three cows, and the remaining pigs emerge behind the men, cutting off their retreat. Snowball sounds the charge and dashes straight at Mr. Jones.',
          'Raising his shotgun, Jones fires. The pellets score bloody streaks along Snowball’s back and kill a sheep on the spot, yet without halting for an instant Snowball flings his fifteen stone against Jones’s legs, hurling the farmer into a pile of dung and sending his gun flying. Even more terrifying to the invaders is Boxer, who rears on his hind legs like a stallion and strikes out with his great iron-shod hooves, stretching a stable-lad from Foxwood lifeless in the mud with his very first blow.',
          'Panic seizes the humans. Butted, kicked, gored, and trampled from every side—with even the cat leaping from a roof onto a cowman’s neck—the men bolt out of the yard and flee down the main road within five minutes of their arrival, pursued by hissing geese.',
        ],
      },
      {
        id: 'ch4-sec4',
        heading: 'IV. Boxer’s Sorrow & The Brass Medals',
        paragraphs: [
          'In the aftermath, Boxer stands pawing sorrowfully at the Foxwood stable-lad lying face down in the mud. With tears in his eyes, Boxer laments that he forgot he was wearing iron shoes and has no wish to take even human life—while Snowball, bleeding from his gunshot wounds, cries that "War is war." When the animals return from searching for Mollie—who is discovered hiding in her stall with her head buried in the manger hay—they find that the stunned stable-lad has already recovered and slipped away.',
          'Reassembling in wild triumph, the animals hoist the flag, sing "Beasts of England," and plant a hawthorn bush over the grave of the fallen sheep. By unanimous vote they establish a military decoration, "Animal Hero, First Class," fashioned from old horse-brasses and conferred immediately upon Snowball and Boxer, with "Animal Hero, Second Class" awarded posthumously to the dead sheep.',
          'Naming the victory the Battle of the Cowshed, the animals mount Mr. Jones’s abandoned shotgun at the foot of the flagstaff like a piece of artillery, resolving to fire it twice a year: on October the twelfth and on Midsummer Day.',
        ],
      },
    ],
    checkpoint: {
      question:
        'Who plans the tactical ambush during the Battle of the Cowshed and is awarded "Animal Hero, First Class" alongside Boxer?',
      options: [
        'Napoleon',
        'Snowball',
        'Squealer',
        'Benjamin',
      ],
      correctIndex: 1,
      explanation:
        'Snowball studies Julius Caesar’s campaigns, leads the feigned retreat and charge in person despite being wounded by Jones’s shotgun pellets, and receives "Animal Hero, First Class" alongside Boxer.',
    },
  },

  // =========================================================================
  // CHAPTER 5
  // =========================================================================
  {
    id: 'chapter-5',
    number: 5,
    title: 'The Windmill Debate',
    subtitle: 'Blueprints, baying hounds, and the end of debate',
    farmState: 'authoritarianism',
    readingTime: 13,
    contextualIntro:
      'Chapter 5 marks the decisive political turning point of the novel. After Mollie defects to the human world, the ideological rivalry between Snowball’s modernization plans and Napoleon’s quiet scheming erupts during the Sunday vote on the Windmill—ending democratic governance on Animal Farm.',
    synopsis:
      'Confronted by Clover over hidden sugar and ribbons, Mollie disappears to pull a publican’s dogcart. Meanwhile, Snowball drafts intricate plans for an electricity-generating windmill on the pasture knoll. When Snowball’s eloquence wins over the Sunday assembly, Napoleon utters a high-pitched whimper, summoning nine brass-collared dogs that chase Snowball off the farm. Napoleon abolishes Sunday debates—and three weeks later claims the Windmill was his own invention all along.',
    keyEvents: [
      'Clover discovers lump sugar and ribbons hidden in Mollie’s stall; Mollie defects to Willingdon',
      'Snowball and Napoleon clash over crop planning, defense strategy, and the Windmill proposal',
      'Snowball chalks the Windmill blueprints on the incubator shed floor; Napoleon urinates on the plans',
      'At the Sunday vote, Snowball’s passionate speech wins the assembly until Napoleon summons his nine dogs',
      'Snowball barely escapes through the hedge; Napoleon abolishes Sunday Meetings and debates',
      'Boxer adopts his second maxim "Napoleon is always right" as Squealer claims the Windmill was Napoleon’s idea ("tactics")',
    ],
    characters: ['Napoleon', 'Snowball', 'Squealer', 'Boxer', 'Clover', 'Mollie', 'Benjamin'],
    characterIds: ['napoleon', 'snowball', 'squealer', 'boxer', 'clover', 'mollie', 'benjamin', 'dogs', 'sheep'],
    themes: ['Coup d’État & Coercive Force', 'Abolition of Democracy', 'Historical Appropriation'],
    symbolismAnalysis:
      'The expulsion of Snowball by the nine privately reared dogs dramatizes the replacement of open political debate by police terror, while the disinterment of Old Major’s skull beside the gun at the flagstaff transforms revolutionary idealism into ritualized state obedience.',
    equalityIndex: 55,
    unlocked: true,
    sections: [
      {
        id: 'ch5-sec1',
        heading: 'I. Ribbons in the Straw: Mollie’s Defection',
        paragraphs: [
          'As winter draws on, Mollie grows increasingly troublesome, arriving late to work every morning and gazing foolishly at her reflection in the drinking pool. One day Clover takes her aside and reveals that she saw one of Mr. Pilkington’s men standing across the Foxwood boundary hedge talking to Mollie and stroking her nose. Though Mollie prances and denies it vehemently, she cannot look Clover in the face and gallops away.',
          'Searching Mollie’s stall, Clover turns over the straw with her hoof and uncovers a hidden pile of lump sugar and several bunches of brightly coloured ribbons. Three days later Mollie disappears. Weeks afterward, the pigeons report seeing her on the far side of Willingdon between the shafts of a smart red-and-black dogcart outside a public-house, wearing a scarlet ribbon round her newly clipped forelock while a fat publican feeds her sugar. None of the animals ever mentions Mollie again.',
        ],
      },
      {
        id: 'ch5-sec2',
        heading: 'II. The Blueprints on the Incubator Floor',
        paragraphs: [
          'During the iron frosts of January, policy is debated inside the Big Barn, where Snowball and Napoleon disagree at every point. While Snowball wins majorities at the Sunday Meetings through his brilliant speeches, Napoleon quietly canvasses support in between times—especially training the sheep to interrupt Snowball’s speeches at crucial moments with prolonged bleating of "Four legs good, two legs bad."',
          'Studying back numbers of the *Farmer and Stockbreeder* alongside three books of Mr. Jones’s—*One Thousand Useful Things to Do About the House*, *Every Man His Own Bricklayer*, and *Electricity for Beginners*—Snowball proposes building a windmill on the highest knoll of the pasture. Operating a dynamo, it would light and warm the stalls in winter and power circular saws, chaff-cutters, and electric milking machines, reducing the animals’ workweek to three days.',
          'Closeted for hours in the smooth-floored incubator shed with a piece of chalk gripped between his trotters, Snowball covers the floor with intricate diagrams of cranks and cog-wheels. All the animals visit daily to marvel at the drawings. Only Napoleon holds aloof until one day he walks heavily round the shed, contemplates the plans out of the corner of his eye, suddenly lifts his leg to urinate over the chalk drawings, and walks out without a word. The farm splits into two factions: "Vote for Snowball and the three-day week" versus "Vote for Napoleon and the full manger," while Benjamin remarks that windmill or no windmill, life will go on as it always has—that is, badly.',
        ],
      },
      {
        id: 'ch5-sec3',
        heading: 'III. The Nine Brass-Collared Hounds',
        paragraphs: [
          'On the Sunday when the Windmill is finally put to the vote, Snowball sets forth his case, and Napoleon replies in barely thirty seconds that the windmill is nonsense and advises nobody to vote for it. Springing to his feet and shouting down the bleating sheep, Snowball launches into a glowing appeal that sweeps the assembly away, painting a vision of electricity lifting sordid labour from their backs forever. By the time he finishes, there is no doubt that the vote will carry for the Windmill.',
          'At that instant Napoleon stands up, casts a peculiar sidelong look at Snowball, and utters a high-pitched whimper no one has ever heard before. Outside, a terrifying baying erupts, and nine enormous, wolf-like dogs wearing brass-studded collars bound into the barn and dash straight for Snowball.',
          'Springing from his place just in time to escape their snapping jaws, Snowball races out the door and across the long pasture toward the road. He slips, recovers, and with one dog’s teeth grazing his tail, puts on a final burst of speed and slips through a hole in the hedge, never to be seen on the farm again. The terrified animals realize at once who the dogs are: the nine puppies Napoleon had taken from Jessie and Bluebell and reared privately in the loft, now wagging their tails to him just as the old dogs had done to Mr. Jones.',
        ],
      },
      {
        id: 'ch5-sec4',
        heading: 'IV. The End of Debate & "Tactics, Comrades!"',
        paragraphs: [
          'Mounting the raised platform with the nine dogs encircling him, Napoleon announces that from now on the Sunday-morning Meetings are abolished. All farm questions will be settled in private by a special committee of pigs presided over by himself; the animals will assemble only to salute the flag, file past the disinterred skull of Old Major nailed to a stump, and receive their weekly orders. When four young porkers in the front row squeal in protest, the dogs let out deep, menacing growls and the sheep break into fifteen minutes of "Four legs good, two legs bad!"',
          'Afterward, Squealer tours the farm explaining that Comrade Napoleon has made a heavy sacrifice in taking the burden of leadership upon himself, lest the animals make wrong decisions and bring Jones back. Troubled at first, Boxer thinks things over and declares, "If Comrade Napoleon says it, it must be right"—adopting "Napoleon is always right" alongside "I will work harder."',
          'Three Sundays later, Napoleon calmly announces that the Windmill will be built after all, warning that it will require two years of hard labour and possible ration reductions. That evening Squealer explains privately that the Windmill was actually Napoleon’s own creation from the beginning—stolen from his papers by Snowball—and that Napoleon had only seemed to oppose it as a clever manoeuvre to get rid of a dangerous traitor. "Tactics, comrades, tactics!" Squealer repeats, skipping round while the three dogs beside him growl so threateningly that the animals accept the explanation without another question.',
        ],
      },
    ],
    checkpoint: {
      question:
        'After expelling Snowball with his nine dogs in Chapter 5, how does Napoleon justify building the Windmill after having previously opposed it?',
      options: [
        'He admits that Snowball was right about electrical power.',
        'Squealer claims the Windmill was Napoleon’s own invention all along and that Napoleon only pretended to oppose it as a manoeuvre ("tactics") to get rid of Snowball.',
        'Mr. Pilkington offers to pay for the windmill construction.',
        'Benjamin convinces Napoleon that the farm needs a corn mill.',
      ],
      correctIndex: 1,
      explanation:
        'Three weeks after Snowball’s expulsion, Squealer tells the animals that Snowball stole the plans from Napoleon’s papers and that Napoleon’s earlier opposition was merely cunning "tactics."',
    },
  },

  // =========================================================================
  // CHAPTER 6
  // =========================================================================
  {
    id: 'chapter-6',
    number: 6,
    title: 'The Windmill',
    subtitle: 'Quarry boulders, human trade, and beds with sheets',
    farmState: 'exploitation',
    readingTime: 12,
    contextualIntro:
      'In Chapter 6, the animals work sixty-hour weeks hauling limestone boulders for the Windmill while Napoleon dismantles the original prohibitions of Animalism one by one: engaging in human trade through Mr. Whymper, moving the pigs into the Farmhouse, and altering the Fourth Commandment.',
    synopsis:
      'Working like slaves through a sixty-hour week and "voluntary" Sunday afternoons, the animals shatter limestone boulders in the quarry, sustained above all by Boxer’s superhuman strain. To procure iron and paraffin, Napoleon hires human solicitor Mr. Whymper and moves the pigs into the Farmhouse, where Muriel reads that the Fourth Commandment now forbids sleeping in a bed "with sheets." In November, a violent gale topples the half-built Windmill, and Napoleon blames Snowball.',
    keyEvents: [
      'Sixty-hour workweeks and "voluntary" Sunday labour backed by a 50% ration penalty',
      'Animals drag boulders up the quarry slope to shatter them by gravity; Boxer does the work of all combined',
      'Napoleon announces trade with humans via solicitor Mr. Whymper to sell hay, wheat, and eggs',
      'The pigs move into the Farmhouse; Muriel reads the Fourth Commandment as "No animal shall sleep in a bed with sheets"',
      'A raging November storm topples the half-built Windmill overnight',
      'Napoleon roars that Snowball crept in by night to destroy the mill and pronounces a death sentence upon him',
    ],
    characters: ['Boxer', 'Napoleon', 'Squealer', 'Clover', 'Benjamin', 'Mr. Whymper'],
    characterIds: ['boxer', 'napoleon', 'squealer', 'clover', 'benjamin', 'sheep', 'dogs', 'mr-whymper'],
    themes: ['Coerced Labour', 'Constitutional Revisionism', 'Scapegoating Nature'],
    symbolismAnalysis:
      'The alteration of the Fourth Commandment ("with sheets") marks the first physical tampering with the tarred barn wall, demonstrating how a regime can rewrite foundational law whenever the ruling class desires a new luxury, relying on the public’s self-doubt regarding their own memory.',
    equalityIndex: 42,
    unlocked: true,
    sections: [
      {
        id: 'ch6-sec1',
        heading: 'I. Gravity in the Quarry & Boxer’s Strain',
        paragraphs: [
          'All that year the animals work like slaves, yet they begrudge no sacrifice, believing everything they do is for themselves and their descendants rather than idle human beings. Throughout spring and summer they work a sixty-hour week, and in August Napoleon institutes "strictly voluntary" Sunday afternoon work—stipulating that any animal who absents itself shall have its rations reduced by half.',
          'Because no animal can stand on hind legs to wield picks and crowbars, breaking the limestone in the quarry initially baffles them until they harness the force of gravity. Lashing ropes around enormous boulders, cows, horses, sheep, and pigs drag them with desperate slowness to the top of the cliff and topple them over the edge to shatter below.',
          'Nothing could be accomplished without Boxer, whose strength seems equal to all the rest of the farm combined. Whenever a boulder slips and drags the crying animals backward down the slope, it is always Boxer who braces his sweat-matted flanks and claws his hooves into the earth to halt the stone. Ignoring Clover’s warnings not to overstrain himself, he wakes three-quarters of an hour early and hauls broken stone alone to the knoll by the light of the harvest moon.',
        ],
      },
      {
        id: 'ch6-sec2',
        heading: 'II. Mr. Whymper & Trade with the Outside World',
        paragraphs: [
          'As summer wears on, shortages of paraffin oil, nails, string, iron for horseshoes, and machinery make themselves felt. One Sunday morning Napoleon announces that Animal Farm will engage in trade with neighboring farms—selling a stack of hay, part of the wheat crop, and later the hens’ eggs on the Willingdon market.',
          'When the animals feel a vague uneasiness—recalling the early resolutions never to deal with humans, engage in trade, or touch money—the four young porkers who timidly raise their voices are silenced by the growling dogs and the bleating sheep. Napoleon announces that a sly-looking Willingdon solicitor named Mr. Whymper will visit every Monday morning as intermediary. Afterward, Squealer tours the stalls assuring everyone that no resolution against trade or money was ever passed—asking shrewdly, "Have you any record of such a resolution? Is it written down anywhere?"',
        ],
      },
      {
        id: 'ch6-sec3',
        heading: 'III. Beds with Sheets',
        paragraphs: [
          'Every Monday Mr. Whymper arrives to take orders from Napoleon, while rumours circulate that Napoleon is negotiating a business agreement with either Mr. Pilkington of Foxwood or Mr. Frederick of Pinchfield. Around this time, the pigs suddenly move into the Farmhouse, taking their meals in the kitchen, using the drawing-room for recreation, and sleeping in the beds.',
          'Disturbed by the memory of a definite rule against beds, Clover goes to the end of the barn and asks Muriel to read the Fourth Commandment aloud. Spelling it out with some difficulty, Muriel reads: "No animal shall sleep in a bed with sheets." Curiously, Clover had not remembered the Fourth Commandment mentioning sheets, yet there it stands on the wall.',
          'Passing by with two or three dogs, Squealer explains that a bed merely means a place to sleep in—like a pile of straw—whereas sheets are a human invention. The pigs have removed the sheets and sleep between blankets, which are no more comfortable than their heavy brainwork requires, adding once again: "Surely none of you wishes to see Jones back?" Days later, it is announced that the pigs will get up an hour later in the mornings than the other animals.',
        ],
      },
      {
        id: 'ch6-sec4',
        heading: 'IV. The November Gale & The Footprints in the Grass',
        paragraphs: [
          'By autumn the Windmill stands nearly half built, its walls admired by every animal except old Benjamin. Then November arrives with raging south-west winds that rock the buildings on their foundations and tear tiles from the barn roof. Waking the next morning, the animals find the flagstaff blown down, an elm tree uprooted like a radish, and—to their utter despair—the Windmill levelled to a heap of scattered stones.',
          'Racing to the knoll, Napoleon paces in silence, his tail rigid and twitching, before halting and roaring in a voice of thunder: "SNOWBALL! Snowball has done this thing!" In sheer malignity, Napoleon declares, the traitor crept in under cover of night to overthrow nearly a year’s work. Pronouncing an immediate death sentence upon Snowball and offering a bushel of apples for his capture, Napoleon snuffs at a few pig footprints in the grass leading toward a hole in the hedge and pronounces them to be Snowball’s. "No more delays, comrades!" he cries. "This very morning we begin rebuilding the windmill, and we will build all through the winter, rain or shine!"',
        ],
      },
    ],
    checkpoint: {
      question:
        'When Clover asks Muriel to read the Fourth Commandment after the pigs move into the Farmhouse in Chapter 6, how has the wording been altered?',
      options: [
        '"No animal shall sleep in a bed without permission."',
        '"No animal shall sleep in a bed with sheets."',
        '"No animal shall sleep in a bed except the Leader."',
        '"No animal shall sleep in a feather bed."',
      ],
      correctIndex: 1,
      explanation:
        'The words "with sheets" have been added to the end of the Fourth Commandment, allowing Squealer to argue that sleeping in Farmhouse beds between blankets was always permitted.',
    },
  },

  // =========================================================================
  // CHAPTER 7
  // =========================================================================
  {
    id: 'chapter-7',
    number: 7,
    title: 'Fear and Confessions',
    subtitle: 'Bitter winter, the hens’ protest, and public purges',
    farmState: 'fear',
    readingTime: 14,
    contextualIntro:
      'During a freezing winter of famine in Chapter 7, Napoleon conceals the farm’s starvation from the outside world, crushes the hens’ rebellion over egg confiscation, turns Snowball into an omnipresent invisible saboteur, and unleashes a bloody purge of forced confessions.',
    synopsis:
      'As frost ruins the potato crop and starvation threatens, Napoleon fills the store-shed bins with sand topped by grain to deceive Mr. Whymper, then orders the hens to surrender four hundred eggs a week. When the hens smash their eggs from the rafters in protest, Napoleon starves them into submission after nine hens die. Accusing Snowball of nocturnal sabotage and secret collaboration with Jones from the beginning, Napoleon stages a terrifying yard assembly where pigs, hens, geese, and sheep confess to treason and are torn to pieces by the dogs—followed immediately by the banning of "Beasts of England."',
    keyEvents: [
      'Starvation winter; sand is poured into grain bins to trick Mr. Whymper',
      'Led by three Black Minorca pullets, the hens smash their eggs rather than surrender 400 a week; nine die when rations are cut',
      'Every mishap on the farm is blamed on Snowball’s nocturnal visits; Squealer claims Snowball was Jones’s secret agent at the Cowshed',
      'At a yard assembly, the dogs drag four pigs to confess, briefly attack Boxer, and execute a pile of confessing animals',
      'Huddled on Windmill Knoll with Clover, the grieving animals sing "Beasts of England," which Squealer immediately outlaws',
    ],
    characters: ['Napoleon', 'Squealer', 'Boxer', 'Clover', 'Benjamin', 'Mr. Whymper'],
    characterIds: ['napoleon', 'squealer', 'boxer', 'clover', 'benjamin', 'dogs', 'sheep', 'hens-and-cows', 'mr-whymper'],
    themes: ['State Terror & Show Trials', 'Total Historical Revisionism', 'Loss of Revolutionary Voice'],
    symbolismAnalysis:
      'Chapter 7 mirrors the Great Purge and Moscow Show Trials of the 1930s as well as the famine of forced collectivization. When Squealer bans "Beasts of England" on the grounds that the revolution is complete, the regime extinguishes the very song of longing that gave birth to the farm.',
    equalityIndex: 25,
    unlocked: true,
    sections: [
      {
        id: 'ch7-sec1',
        heading: 'I. Frost, Famine & The Sand-Filled Bins',
        paragraphs: [
          'A bitter winter of sleet, snow, and hard frost grips the farm until February. Determined to rebuild the Windmill walls three feet thick instead of eighteen inches, the animals toil in the freezing cold while the corn ration is drastically reduced and the clamped potato crop rots from frost. For days at a time the animals have nothing to eat but chaff and mangels.',
          'Knowing that human beings are spreading fresh rumours of famine and cannibalism on Animal Farm, Napoleon resolves to conceal the food shortage from the outside world. Instructing the sheep to remark casually within Mr. Whymper’s hearing that rations have been increased, Napoleon orders the nearly empty bins in the store-shed to be filled almost to the brim with sand and covered with a thin layer of remaining grain and meal. Led past the bins, Whymper is completely deceived and reports to Willingdon that there is no food shortage.',
        ],
      },
      {
        id: 'ch7-sec2',
        heading: 'II. The Rebellion of the Hens',
        paragraphs: [
          'By late January, grain must be procured at any cost. Rarely appearing in public now except surrounded by six growling dogs, Napoleon announces through Squealer that the hens must surrender four hundred eggs a week under a contract with Whymper. Having just prepared their clutches for the spring sitting, the hens raise a terrible outcry that taking their eggs is murder.',
          'Led by three young Black Minorca pullets, the hens stage the first open protest since the expulsion of Jones: flying up to the rafters, they lay their eggs there so that they smash to pieces on the floor below. Napoleon acts swiftly and ruthlessly, stopping the hens’ rations entirely and decreeing death for any animal who gives them so much as a grain of corn. After five days the hens capitulate; nine have died of starvation and are buried in the orchard under the official claim that they died of coccidiosis, while a grocer’s van arrives weekly to carry off the eggs.',
        ],
      },
      {
        id: 'ch7-sec3',
        heading: 'III. The Invisible Saboteur',
        paragraphs: [
          'While Napoleon hesitates between selling a seasoned pile of beech timber to Mr. Pilkington or Mr. Frederick, an alarming discovery is announced in the spring: Snowball is secretly frequenting the farm by night! Whenever a window breaks, a drain blocks, eggs are crushed, or the store-shed key is mislaid, the animals are convinced Snowball crept in under darkness to do it—continuing to believe it even after the lost key is found under a sack of meal.',
          'After Napoleon snuffs the ground across the barn and vegetable garden, barking "Snowball! He has been here! I can smell him distinctly!", Squealer summons the terrified animals to announce that Snowball has sold himself to Frederick of Pinchfield and was, in fact, Mr. Jones’s secret agent from the very beginning.',
          'Stupefied, Boxer puzzles over the claim for a long time before objecting: "I do not believe that. Snowball fought bravely at the Battle of the Cowshed. I saw him myself." Squealer replies that Jones’s gunshot was part of a prearranged plot and paints so graphic a picture of Comrade Napoleon springing forward with a cry of "Death to Humanity!" to sink his teeth into Jones’s leg that the animals think they remember it. When Squealer adds slowly that Comrade Napoleon has stated categorically that Snowball was Jones’s agent from the start, Boxer relents—"If Comrade Napoleon says it, it must be right"—though Squealer casts a very ugly look at Boxer from his twinkling eyes before warning that Snowball’s secret agents are lurking among them at that very moment.',
        ],
      },
      {
        id: 'ch7-sec4',
        heading: 'IV. The Yard Executions & The Banning of the Anthem',
        paragraphs: [
          'Four days later, Napoleon orders all animals to assemble in the yard. Emerging from the Farmhouse wearing both "Animal Hero, First Class" and "Animal Hero, Second Class" medals and flanked by his nine huge dogs, Napoleon surveys the cowering crowd and utters a high-pitched whimper. Instantly the dogs bound forward, seize the four young pigs who had protested when Sunday Meetings were abolished, and drag them bleeding by the ears to Napoleon’s feet.',
          'Tasting blood, three of the dogs suddenly fling themselves upon Boxer! Putting out his great hoof, Boxer catches one dog in mid-air and pins it helplessly to the ground while the other two flee. Looking to Napoleon to ask whether he should crush the dog to death, Boxer obeys Napoleon’s sharp order to release it.',
          'Trembling, the four pigs confess that they have been secretly in touch with Snowball and collaborated with him to destroy the Windmill. The dogs immediately tear their throats out. When Napoleon demands whether any other animal has anything to confess, the three Black Minorca hens step forward to say Snowball appeared to them in a dream; a goose confesses to hiding six ears of corn; a sheep confesses to urinating in the drinking pool at Snowball’s urging; and two more sheep confess to chasing an old ram with a cough around a bonfire until he died. All are slain on the spot until a pile of corpses lies before Napoleon’s feet and the yard is heavy with the smell of blood.',
          'Shaken and miserable, the surviving animals creep up to Windmill Knoll and huddle around Clover while Boxer trots back to the quarry repeating that he will get up a full hour earlier. Looking down over the sunlit pasture, Clover’s eyes fill with tears as she reflects that these scenes of terror and slaughter are far from the society of equals where the strong protect the weak that they had dreamed of on the night of Old Major’s speech. Seeking comfort, she begins to sing "Beasts of England" slowly and mournfully—until Squealer arrives attended by two dogs to announce that by special decree of Comrade Napoleon, "Beasts of England" is abolished forever, replaced by Minimus’s lifeless ode, "Animal Farm, Animal Farm, Never through me shalt thou come to harm!"',
        ],
      },
    ],
    checkpoint: {
      question:
        'Why does Squealer announce at the end of Chapter 7 that the singing of "Beasts of England" is permanently forbidden?',
      options: [
        'Because Mr. Pilkington complained about the noise.',
        'He claims "Beasts of England" was the song of the Rebellion, and now that internal and external traitors have been executed, the Rebellion is completed and a better society is already established.',
        'Because the animals forgot the words to the third verse.',
        'Because Old Major had borrowed the tune from Mr. Jones.',
      ],
      correctIndex: 1,
      explanation:
        'Squealer declares that "Beasts of England" expressed longing for a better society in days to come, and since that society has now supposedly been established after the executions, the song no longer has any purpose.',
    },
  },

  // =========================================================================
  // CHAPTER 8
  // =========================================================================
  {
    id: 'chapter-8',
    number: 8,
    title: 'Napoleon’s Power',
    subtitle: 'Forged banknotes and the Battle of the Windmill',
    farmState: 'destruction',
    readingTime: 14,
    contextualIntro:
      'In Chapter 8, Napoleon’s cult of personality reaches royal proportions while the Sixth and Fifth Commandments are secretly revised. Diplomatic double-dealing over the timber pile leads to Frederick’s counterfeit banknotes and an armed invasion that blasts the newly completed Windmill to pieces.',
    synopsis:
      'Muriel reads the Sixth Commandment as "No animal shall kill any other animal WITHOUT CAUSE." While Napoleon dines from the Crown Derby service and is celebrated in poem and portrait on the barn wall, he shocks the farm by selling the timber to Frederick—only to discover the five-pound notes are forgeries. Frederick’s men invade with guns and dynamite the completed "Napoleon Mill." Though the animals drive the attackers off at heavy cost, the pigs celebrate by drinking whisky from the cellar and amending the Fifth Commandment to read "No animal shall drink alcohol TO EXCESS."',
    keyEvents: [
      'The Sixth Commandment is discovered to read "No animal shall kill any other animal WITHOUT CAUSE"',
      'Napoleon adopts royal titles ("Father of All Animals") and has his portrait and Minimus’s poem painted on the barn wall',
      'Napoleon abruptly sells the timber pile to Frederick, who pays with forged five-pound banknotes',
      'Frederick and fifteen armed men invade, pack blasting powder into the completed Windmill, and blow it up',
      'Enraged animals charge into gunfire to drive Frederick’s men off; Boxer’s hoof is split and his hind leg peppered with shot',
      'After a drunken night in the Farmhouse, Squealer falls from a broken ladder at midnight beside white paint, and the Fifth Commandment reads "No animal shall drink alcohol TO EXCESS"',
    ],
    characters: ['Napoleon', 'Squealer', 'Boxer', 'Benjamin', 'Clover', 'Mr. Frederick', 'Mr. Pilkington', 'Mr. Whymper'],
    characterIds: ['napoleon', 'squealer', 'boxer', 'benjamin', 'clover', 'dogs', 'sheep', 'mr-frederick', 'mr-pilkington', 'mr-whymper'],
    themes: ['Cult of Personality', 'Diplomatic Betrayal', 'Pyrrhic Victory & Hypocrisy'],
    symbolismAnalysis:
      'The destruction of the Windmill by blasting powder after Napoleon’s sudden timber deal with Frederick parallels the collapse of the Molotov–Ribbentrop Pact and the devastating Nazi invasion of 1941, while Boxer’s bewildered question—"What victory? Then we have won back what we had before"—pierces through Squealer’s celebratory gunfire.',
    equalityIndex: 18,
    unlocked: true,
    sections: [
      {
        id: 'ch8-sec1',
        heading: 'I. "Without Cause" & The Cult of Comrade Napoleon',
        paragraphs: [
          'Days after the terror of the executions subsides, Clover asks Muriel to read the Sixth Commandment on the barn wall, sinceBenjamin as usual refuses to meddle. Muriel reads: "No animal shall kill any other animal WITHOUT CAUSE." Somehow the last two words had slipped from the animals’ memory, convincing them that killing traitors in league with Snowball had violated no law.',
          'While the animals toil harder than ever to rebuild the Windmill walls twice as thick, Squealer reads out Sunday lists of figures proving that production of every foodstuff has increased by 200%, 300%, or 500%. Napoleon himself now appears in public less than once a fortnight, preceded by a black cockerel marching as trumpeter and surrounded by his dogs. Living in separate Farmhouse apartments and eating from the Crown Derby dinner service, he is addressed as "our Leader, Comrade Napoleon," "Father of All Animals," "Terror of Mankind," and "Ducklings’ Friend."',
          'Minimus composes a poem entitled *Comrade Napoleon* ("Friend of fatherless! Fountain of happiness! Lord of the swill-bucket!"), which Napoleon orders inscribed on the opposite end of the Big Barn surmounted by his profile portrait painted in white by Squealer.',
        ],
      },
      {
        id: 'ch8-sec2',
        heading: 'II. The Timber Deal & The Forged Banknotes',
        paragraphs: [
          'All summer, negotiations over the seasoned beech timber swing between Mr. Frederick and Mr. Pilkington. While horrors are reported of Frederick’s cruelty at Pinchfield and pigeons are ordered to drop the slogan "Death to Humanity" in favour of "Death to Frederick," the animals finish the Windmill structure in autumn on the exact appointed day, naming it Napoleon Mill.',
          'Two days later, Napoleon stuns a special barn assembly by announcing he has sold the timber to Frederick after all! Breaking off all relations with Foxwood and changing the slogan to "Death to Pilkington," Squealer praises Napoleon’s cunning for forcing Frederick to raise his price by twelve pounds and demanding payment in real five-pound notes rather than a cheque. Reposing on the straw platform wearing both his medals, Napoleon displays the pile of banknotes on a china dish as the animals file reverently past.',
          'Three days later, Mr. Whymper races up the path on his bicycle, his face deadly pale. A choking roar of rage sounds from Napoleon’s apartments: the banknotes are forgeries! Frederick has obtained the timber for nothing.',
        ],
      },
      {
        id: 'ch8-sec3',
        heading: 'III. Blasting Powder at the Battle of the Windmill',
        paragraphs: [
          'The very next morning Frederick and fifteen men armed with half a dozen guns march through the five-barred gate. Opening fire at fifty yards, they drive the wounded animals back into the shelter of the farm buildings while Pilkington replies to Napoleon’s plea for help with a pencilled note reading: "Serves you right."',
          'Halting around the Windmill, two of Frederick’s men produce a crowbar and sledgehammer. When Napoleon cries that the walls are far too thick to knock down in a week, Benjamin watches intently and nods his long muzzle: "Do you not see what they are doing? In another moment they are going to pack blasting powder into that hole." Moments later, a deafening roar shakes the earth, a huge cloud of black smoke rises, and the Windmill ceases to exist.',
          'At the sight of their two years of labour obliterated, rage drowns out the animals’ fear. Charging straight into the hail of pellets, they fight at close quarters: a cow, three sheep, and two geese are killed, and Boxer takes a dozen pellets in his hind leg and splits his hoof while breaking three men’s heads. When Napoleon’s nine bodyguard dogs ambush the men’s flank from behind the hedge, Frederick’s forces flee in panic through the thorn bushes.',
          'As the weary, bleeding animals limp back past the vanished foundations of the mill, Squealer comes skipping toward them as the gun booms a salute. "What is that gun firing for?" asks Boxer. "To celebrate our victory!" cries Squealer. When Boxer replies that they have merely won back the ground they had before while losing the Windmill, Squealer declares that reclaiming the sacred soil of Animal Farm is a mighty triumph, and Napoleon awards himself a new decoration, the Order of the Green Banner.',
        ],
      },
      {
        id: 'ch8-sec4',
        heading: 'IV. The Whisky Cellar & The Broken Ladder at Midnight',
        paragraphs: [
          'Days later, the pigs discover an overlooked case of whisky in the Farmhouse cellar. That night loud singing—including strains of "Beasts of England"—echoes from the house, and at half-past nine Napoleon is seen galloping round the yard wearing Mr. Jones’s old bowler hat. The next morning a dejected Squealer announces with tears that Comrade Napoleon is dying, and issues Napoleon’s solemn final decree: the drinking of alcohol shall be punished by death.',
          'By evening, however, Napoleon recovers from his hangover and instructs Whymper to purchase booklets on brewing and distilling, ordering the small retirement paddock beyond the orchard to be ploughed up and sown with barley.',
          'Soon afterward, at midnight on a moonlit night, a loud crash wakes the yard. At the foot of the tarred barn wall where the Seven Commandments are written lies a ladder broken in two pieces, and sprawling beside it lies a stunned Squealer with a lantern, a paint-brush, and an overturned pot of white paint. The dogs immediately form a ring around him and escort him back to the Farmhouse. None of the animals understands what this means except old Benjamin, who nods his muzzle knowingly and says nothing—until a few days later Muriel notices that the Fifth Commandment actually reads: "No animal shall drink alcohol TO EXCESS."',
        ],
      },
    ],
    checkpoint: {
      question:
        'What do the animals find at midnight at the foot of the Seven Commandments wall near the end of Chapter 8?',
      options: [
        'Snowball painting "Vote for the Windmill" in chalk.',
        'Squealer sprawling beside a broken ladder, a lantern, a paint-brush, and an overturned pot of white paint, followed days later by the Fifth Commandment reading "No animal shall drink alcohol TO EXCESS."',
        'Mr. Whymper nailing a trade contract to the barn door.',
        'Moses the raven perched above the wall.',
      ],
      correctIndex: 1,
      explanation:
        'Caught red-handed after falling from the ladder while altering the Fifth Commandment, Squealer is escorted away by the dogs; only Benjamin understands what happened, while the other animals believe they had simply forgotten the words "to excess."',
    },
  },

  // =========================================================================
  // CHAPTER 9
  // =========================================================================
  {
    id: 'chapter-9',
    number: 9,
    title: 'Boxer’s Fate',
    subtitle: 'The collapse of the farm’s most loyal heart',
    farmState: 'betrayal',
    readingTime: 13,
    contextualIntro:
      'Chapter 9 brings the emotional tragedy of the novel to its peak. As rations are "readjusted" downward for everyone except the pigs and dogs and Animal Farm is proclaimed a one-candidate Republic, Boxer strains to rebuild the Windmill until his lungs give out—leading to the arrival of the horse-slaughterer’s van.',
    synopsis:
      'Concealing his pain from a split hoof, Boxer works tirelessly toward his twelfth birthday while the pigs reserve all barley for their daily beer rations, stage weekly Spontaneous Demonstrations, and elect Napoleon unanimous President. One summer evening Boxer collapses at the quarry with a failed lung. Claiming to send him to the veterinary hospital at Willingdon, the pigs sell him to Alfred Simmonds, Horse Slaughterer and Glue Boiler. Despite Benjamin’s frantic warning and Clover’s cries, Boxer is too weak to kick through the van doors, and days later the pigs buy another case of whisky.',
    keyEvents: [
      'Rations are repeatedly "readjusted" downward while thirty-one piebald piglets of Napoleon’s are schooled in the Farmhouse',
      'All animals must step aside for pigs on the path; pigs receive a daily pint of beer and wear green Sunday ribbons',
      'Weekly "Spontaneous Demonstrations" and the unanimous election of Napoleon as President of the Republic',
      'Moses the raven returns preaching Sugarcandy Mountain and receives a daily gill of beer from the pigs',
      'Boxer collapses with a failed lung while dragging stone to the Windmill',
      'Benjamin reads "Alfred Simmonds, Horse Slaughterer and Glue Boiler" on the van taking Boxer away',
      'Squealer fabricates a hospital deathbed story and the pigs purchase a fresh crate of whisky',
    ],
    characters: ['Boxer', 'Clover', 'Benjamin', 'Squealer', 'Napoleon', 'Moses'],
    characterIds: ['boxer', 'clover', 'benjamin', 'squealer', 'napoleon', 'moses', 'sheep', 'dogs'],
    themes: ['Betrayal of the Working Class', 'State Pageantry vs. Hunger', 'Cynicism Shattered Too Late'],
    symbolismAnalysis:
      'Boxer’s sale to the glue boiler fulfills the exact prophecy Old Major warned Boxer against in Chapter 1 ("Jones will sell you to the knacker, who will cut your throat and boil you down")—except that it is carried out not by Mr. Jones, but by Comrade Napoleon to buy a crate of whisky.',
    equalityIndex: 10,
    unlocked: true,
    sections: [
      {
        id: 'ch9-sec1',
        heading: 'I. Split Hooves, "Readjusted" Rations & Piebald Piglets',
        paragraphs: [
          'Boxer’s split hoof takes a long time to heal, yet when rebuilding of the Windmill begins the day after the victory celebrations, he refuses to take a single day off. Though Clover treats his hoof with chewed herb poultices and begs him alongside Benjamin to spare his lungs, Boxer insists on seeing the Windmill well under way before his twelfth birthday—the age fixed for a horse’s retirement.',
          'Life grows harsher through another freezing winter. Rations are reduced again—always referred to by Squealer as a "readjustment," never a "reduction"—for everyone except the pigs and dogs, while Squealer’s shrill lists of figures prove they have more oats, hay, and straw than in Jones’s day. Meanwhile, the four sows litter simultaneously, producing thirty-one piebald young pigs fathered by Napoleon. Educated in the Farmhouse kitchen until a brick schoolroom is built, the young pigs are forbidden to play with other animals, and a rule is laid down that whenever a pig and another animal meet on the path, the other animal must stand aside, while all pigs are granted the privilege of wearing green ribbons on their tails on Sundays.',
        ],
      },
      {
        id: 'ch9-sec2',
        heading: 'II. Barley Brew, Spontaneous Demonstrations & Sugarcandy Mountain',
        paragraphs: [
          'To pay for schoolroom bricks, lamp oil, candles, and sugar for Napoleon’s table, the hens’ egg contract is raised to six hundred a week, rations are cut in December and February, and stall lanterns are forbidden. In late February, the rich scent of cooking barley wafts from the old brew-house: all barley is reserved for the pigs, who now receive a daily pint of beer—with half a gallon served to Napoleon in the Crown Derby soup tureen.',
          'To help the animals forget their empty bellies, Napoleon commands a weekly "Spontaneous Demonstration," where the animals march in military formation behind his black cockerel, recite poems, listen to Squealer’s statistics, and hear the gun fired. In April, Animal Farm is proclaimed a Republic with a single candidate—Napoleon, who is elected unanimously—while fresh documents claim Snowball openly led the human forces at the Battle of the Cowshed crying "Long live Humanity!"',
          'In mid-summer, Moses the raven suddenly reappears after years of absence, perching on a stump to preach of Sugarcandy Mountain beyond the dark clouds. Many starving animals believe him, and while the pigs publicly declare his stories to be lies, they allow him to remain on the farm without working and grant him an allowance of a gill of beer a day.',
        ],
      },
      {
        id: 'ch9-sec3',
        heading: 'III. The Collapse at the Quarry & The Knacker’s Van',
        paragraphs: [
          'With his hide dulled and his great haunches shrunken, Boxer strains against the quarry boulders with only sheer will keeping him on his feet, his lips forming the voiceless words "I will work harder." Late one summer evening, two pigeons race into the yard crying: "Boxer has fallen! He is lying on his side and can’t get up!"',
          'Half the farm rushes to Windmill Knoll, where Boxer lies between the shafts of the cart with his neck stretched out, his eyes glazed, and a thin stream of blood trickling from his mouth. Dropping to her knees, Clover calls his name, and Boxer whispers weakly that his lung has given way, adding that he looks forward to retiring with Benjamin and learning the remaining twenty-two letters of the alphabet. Squealer arrives full of professed sympathy to announce that Comrade Napoleon is arranging to send Boxer to the human veterinary hospital at Willingdon.',
          'For two days Boxer rests in his stall while Clover and Benjamin tend him after working hours. Then, in the middle of the day while the animals are weeding turnips under a pig’s supervision, Benjamin comes galloping from the buildings braying at the top of his voice—the first time anyone has ever seen Benjamin excited or galloping: "Quick, quick! Come at once! They’re taking Boxer away!"',
        ],
      },
      {
        id: 'ch9-sec4',
        heading: 'IV. "Fools! Do You Not See What Is Written on That Van?"',
        paragraphs: [
          'Breaking off work without waiting for orders, the animals race into the yard where a large closed van drawn by two horses stands with a bowler-hatted driver on the box. As the animals chorus "Good-bye, Boxer!", Benjamin prances and stamps his small hooves: "Fools! Fools! Do you not see what is written on the side of that van?" Pushing Muriel aside in the deadly silence, Benjamin reads aloud: "\'Alfred Simmonds, Horse Slaughterer and Glue Boiler, Willingdon. Dealer in Hides and Bone-Meal. Kennels Supplied.\' Do you not understand what that means? They are taking Boxer to the knacker’s!"',
          'A cry of horror bursts from every throat as the driver whips up his horses. Forcing her way to the front at a heavy canter, Clover screams: "Boxer! Boxer! Get out! Get out quickly! They’re taking you to your death!" Boxer’s face, with the white stripe down his nose, appears at the small window at the back of the van, and a moment later a tremendous drumming of hooves echoes from inside as he tries to kick his way out. Once, a few kicks from Boxer’s hooves would have smashed the van to matchwood; but his strength has left him, and the drumming grows fainter and dies away as the van disappears through the five-barred gate. Boxer is never seen again.',
          'Three days later Squealer announces that Boxer died in the hospital at Willingdon after receiving every care, wiping away a tear as he claims Boxer’s last whispered words were "Long live Animal Farm! Long live Comrade Napoleon! Napoleon is always right." Shifting his demeanour, Squealer dismisses the "wicked rumour" about the knacker’s van by claiming the veterinary surgeon had bought the van from the horse-slaughterer and had not yet painted out the old name. Relieved, the animals hear Napoleon’s Sunday oration reminding them of Boxer’s two favourite maxims—and on the day appointed for the memorial banquet, a grocer’s van delivers a large wooden crate to the Farmhouse, followed that night by uproarious singing, a violent quarrel, the crash of glass, and word that the pigs have acquired the money to buy another case of whisky.',
        ],
      },
    ],
    checkpoint: {
      question:
        'Who reads the lettering on the side of the van taking Boxer away in Chapter 9, and what does the sign actually say?',
      options: [
        'Snowball reads "Willingdon Veterinary Hospital & Sanctuary."',
        'Benjamin reads "Alfred Simmonds, Horse Slaughterer and Glue Boiler, Willingdon. Dealer in Hides and Bone-Meal. Kennels Supplied."',
        'Clover reads "Foxwood Carriage Company."',
        'Squealer reads "Pinchfield Timber Transport."',
      ],
      correctIndex: 1,
      explanation:
        'Breaking his lifelong detachment, Benjamin gallops to warn the animals and reads the horse-slaughterer’s sign aloud on the side of the van.',
    },
  },

  // =========================================================================
  // CHAPTER 10
  // =========================================================================
  {
    id: 'chapter-10',
    number: 10,
    title: 'The Final Transformation',
    subtitle: 'Two legs, whips, and the farmhouse window',
    farmState: 'transformation',
    readingTime: 12,
    contextualIntro:
      'Years later, the concluding chapter brings Orwell’s allegory full circle. With almost all witnesses of the Rebellion dead, the pigs walk out on hind legs carrying whips, replace the Seven Commandments with a single paradoxical maxim, restore the name "The Manor Farm," and become indistinguishable from human masters.',
    synopsis:
      'Years pass and only Clover, Benjamin, Moses, and a few pigs remember the days before the Rebellion. Though the farm is wealthier and the completed Windmill mills corn for money profit, the working animals remain cold and hungry. After Squealer trains the sheep in secret for a week, the pigs march into the yard on their hind legs carrying whips while the sheep bleat "Four legs good, two legs BETTER!" On the barn wall Benjamin reads the single remaining Commandment to Clover: "ALL ANIMALS ARE EQUAL, BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS." That night, peering through the Farmhouse dining-room window as Napoleon and Mr. Pilkington toast the restoration of "The Manor Farm" and quarrel over two Aces of Spades, the animals can no longer tell which is pig and which is man.',
    keyEvents: [
      'Years pass; Muriel, Jessie, Bluebell, Pincher, and Mr. Jones are dead, and no animal has ever retired',
      'The completed Windmill is used to mill corn for money profit rather than generating electricity for the stalls',
      'Squealer takes the sheep to a birch spinney for a week to teach them "Four legs good, two legs BETTER!"',
      'Squealer, the pigs, and Napoleon march out on their hind legs; Napoleon carries a whip in his trotter',
      'Benjamin reads the single remaining Commandment on the tarred barn wall to Clover',
      'The pigs wear Mr. and Mrs. Jones’s clothes and host neighboring human farmers led by Mr. Pilkington',
      'Napoleon abolishes "Comrade," buries Major’s skull, removes the hoof and horn from the flag, and restores the name "The Manor Farm"',
      'Napoleon and Pilkington simultaneously play an Ace of Spades; outside the window, pig and man are indistinguishable',
    ],
    characters: ['Clover', 'Benjamin', 'Napoleon', 'Squealer', 'Moses', 'Mr. Pilkington'],
    characterIds: ['clover', 'benjamin', 'napoleon', 'squealer', 'moses', 'sheep', 'dogs', 'mr-pilkington', 'mr-whymper'],
    themes: ['Totalitarian Convergence', 'Erasure of Memory & Language', 'The Indistinguishable Face of Power'],
    symbolismAnalysis:
      'The final card game where Napoleon and Mr. Pilkington simultaneously play an Ace of Spades encapsulates the central thesis of the novel: authoritarian regimes of every ideological label ultimately converge in their methods—wielding the whip over the working class while cheating one another at the table of power.',
    equalityIndex: 2,
    unlocked: true,
    sections: [
      {
        id: 'ch10-sec1',
        heading: 'I. The Passing of the Years & The Corn Mill',
        paragraphs: [
          'Years pass as the seasons come and go and the short animal lives flee by. A time arrives when no one remembers the old days before the Rebellion except Clover, Benjamin, Moses the raven, and a number of the pigs. Muriel is dead; Bluebell, Jessie, and Pincher are dead; Mr. Jones has died in an inebriates’ home in another part of the country. Snowball is forgotten, and Boxer is forgotten except by the few who knew him. Clover is now an old, stout mare with stiff joints and rheumy eyes—two years past the retiring age, though no animal has ever actually retired. Napoleon is a mature boar of twenty-four stone, Squealer is so fat he can scarcely see out of his eyes, and old Benjamin is greyer about the muzzle and more taciturn than ever.',
          'Enlarged by two fields purchased from Mr. Pilkington, the farm is more prosperous and better organized, possessing a threshing machine, a hay elevator, and the completed Windmill. Yet the Windmill is not used to generate electrical power to light or warm the stalls; it is used for milling corn and brings in a handsome money profit while the animals build a second mill. Napoleon has denounced Snowball’s old dreams of three-day weeks and heated stalls as contrary to the spirit of Animalism, declaring that the truest happiness lies in working hard and living frugally.',
          'While the pigs and dogs multiply and expend endless labour upon mysterious "files," "reports," "minutes," and "memoranda"—large sheets of paper closely covered with writing and immediately burnt in the furnace—the working animals remain hungry, sleep on straw, and labour in the fields, unable to remember whether life was better or worse in the days of Jones. Yet they never lose their pride in belonging to the only farm in England owned and operated by animals.',
        ],
      },
      {
        id: 'ch10-sec2',
        heading: 'II. The March on Two Legs & The Single Commandment',
        paragraphs: [
          'One day in early summer, Squealer leads the sheep to a piece of waste ground overgrown with birch saplings at the far end of the farm, keeping them there for a whole week to teach them a new song in privacy. On the pleasant evening after their return, as the animals make their way back from work, Clover lets out a terrified neigh in the yard. Racing in, the animals behold what Clover has seen: a pig walking on his hind legs.',
          'It is Squealer, strolling across the yard on two legs with his considerable bulk balanced upright. Out from the Farmhouse door files a long line of pigs, all walking on their hind legs, followed by a tremendous baying of dogs, the shrill crowing of the black cockerel, and Napoleon himself marching majestically upright, casting haughty glances from side to side and carrying a whip in his trotter.',
          'In the deadly silence, the amazed and terrified animals are on the verge of uttering a word of protest after years of habit—when, as if at a signal, the sheep burst into a thunderous bleating of: "Four legs good, two legs BETTER! Four legs good, two legs BETTER!" By the time the chanting subsides five minutes later, the pigs have marched back into the Farmhouse.',
          'Tugging gently at Benjamin’s mane, Clover leads him to the end of the Big Barn where the Seven Commandments were inscribed. With her dim eyes failing, she asks whether the Seven Commandments are the same as they used to be. For once Benjamin consents to break his lifelong rule, reading aloud the only words that remain on the tarred wall: "ALL ANIMALS ARE EQUAL, BUT SOME ANIMALS ARE MORE EQUAL THAN OTHERS."',
        ],
      },
      {
        id: 'ch10-sec3',
        heading: 'III. Wardrobes, Whips & The Deputation of Farmers',
        paragraphs: [
          'After that, it does not seem strange when the pigs supervising field work the next day all carry whips in their trotters. It does not seem strange to learn that the pigs have bought a wireless set, arranged to install a telephone, and subscribed to *John Bull*, *Tit-Bits*, and the *Daily Mirror*—nor when Napoleon strolls in the garden with a pipe in his mouth wearing Mr. Jones’s black coat, ratcatcher breeches, and leather leggings, while his favourite sow wears Mrs. Jones’s watered silk Sunday dress.',
          'A week later, several dogcarts drive up to the farm carrying a deputation of neighboring human farmers invited for a tour of inspection. Admiring everything they see—especially the Windmill—they watch the animals weeding the turnip field with their faces lowered, not knowing whether to be more frightened of the pigs or of the human visitors.',
        ],
      },
      {
        id: 'ch10-sec4',
        heading: 'IV. The Farmhouse Window & The Two Aces of Spades',
        paragraphs: [
          'That evening, loud laughter and bursts of singing echo from the Farmhouse. Stricken with curiosity at the sound of animals and humans meeting on terms of equality for the first time, Clover leads the animals on tiptoe into the garden to peer through the dining-room window. Round the long table sit half a dozen farmers and half a dozen eminent pigs, with Napoleon occupying the seat of honour at the head, playing cards and refilling their mugs from a large jug of beer.',
          'Rising with his mug in hand, Mr. Pilkington of Foxwood declares his satisfaction that the long period of mistrust has ended. Today, he says, he and his friends have found on Animal Farm a discipline and orderliness that should be an example to farmers everywhere—noting that the lower animals on Animal Farm do more work and receive less food than any animals in the county. Choking with amusement until his chins turn purple, Pilkington delivers his witticism: "If you have your lower animals to contend with, we have our lower classes!" and proposes a toast to the prosperity of Animal Farm.',
          'After clinking his mug against Pilkington’s, Napoleon replies that he too is glad the period of misunderstanding is over. To promote confidence still further, he announces that the foolish custom of animals addressing one another as "Comrade" will be suppressed; the boar’s skull nailed to the garden post has already been buried; the white hoof and horn have been removed from the green flag; and the name "Animal Farm" is abolished. Henceforward the property shall be known as "The Manor Farm"—its correct and original name.',
          'As the company empties their mugs to "The Manor Farm," the animals outside gaze in bewilderment at the faces of the pigs, which seem to be melting and changing. Creeping twenty yards away, the animals are halted by a sudden uproar of shouting, table-banging, and furious denials from the dining room. Rushing back to the window, they see why a violent quarrel has broken out: Napoleon and Mr. Pilkington have each played an Ace of Spades simultaneously. Twelve voices are shouting in anger, and they are all alike. "The creatures outside looked from pig to man, and from man to pig, and from pig to man again; but already it was impossible to say which was which."',
        ],
      },
    ],
    checkpoint: {
      question:
        'At the end of Chapter 10, what causes the violent quarrel at the Farmhouse card table as the animals watch through the window?',
      options: [
        'Mr. Frederick returns with another set of forged banknotes.',
        'Napoleon and Mr. Pilkington have each played an Ace of Spades simultaneously.',
        'Squealer spills the Crown Derby soup tureen.',
        'Moses flies into the dining room.',
      ],
      correctIndex: 1,
      explanation:
        'While playing cards after their mutual toasts, Napoleon and Mr. Pilkington both cheat by playing an Ace of Spades at the exact same moment—revealing twelve identical voices shouting in anger as pig and man become indistinguishable.',
    },
  },
];
