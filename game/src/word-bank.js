// The Chainlight dictionary: common words grouped by their first letter,
// plus the friendly start words a chain can open with. Every letter of the
// alphabet has words here, so a chain can always continue.

const WORDS_BY_LETTER = {
  a: "apple amber anchor animal arrow artist autumn avenue awake album almond alpha anchor angel angle ankle answer anvil apricot archer arena armor aroma aspire atlas attic audio aunt autumn avenue avoid award aware axis",
  b: "banana basket beacon bear berry breeze bridge bright brook bubble bucket butter button bacon badge bamboo banjo barley basket battle beach bean bear beaver berry bicycle birch blanket blossom boat bonnet border bottle bounce brave bread brick bridge broom bubble bucket buddy butter button",
  c: "candle canyon captain carrot castle cedar chain chalk charm cheese cherry circle circus citrus cliff clock cloud clover coach coast cobble cocoa coffee coin comet compass copper coral cottage cotton couch crane creek cricket crown crystal cupboard current cushion cycle",
  d: "daisy dance dapple dawn delta desert diary dice dinner dolphin domino donor door dove dragon dream drift drum duck dune dusk dust dutch dwarf dynamo daffodil dagger daily dairy daisy damage dancer dandy danger dapple darling dawn dazzle delta desert",
  e: "eagle early earth easel ebony echo edge eel eerie effort egg elbow elder elect eleven elm ember emerald emit empire empty enamel energy engine enjoy enough enter entire entry envy epoch equal equip era error essay estate etch evening event every exact exam exit exotic extra eye",
  f: "fabric falcon fancy farm feather fence fern ferry festival fever fiddle field fierce figure filter finger fir fire firm first fish fiddle fjord flag flame flash flat flavor fleece fleet flesh flex flick flight flint float flock flood floor flour flower fluent flute foam focus fog foil fold folk fond font food fool foot forest forge fork fort fossil foster fountain fox fraction frame free freeze fresh friend frog frost fruit fuel full fun fur future",
  g: "garden garlic garnet gather gaze gecko gem gentle gesture ghost giant gift giggle ginger giraffe girl give glacier glad glance glass gleam glide glimpse globe glory glove glow glue goat goblet gold golf gondola good goose gorge gorilla gossip gown grab grace grade grain grand grape graph grasp grass gravity gray great green greet grid griffin grin grip grit grocery ground grove grow guard guess guest guide guitar gulf gum gust gutter gym",
  h: "habit hair half hall hammer hamster hand harbor hardy harm harvest hat hatch haven hawk hazard hazel head health heart hearth heat heaven hedge height hello helmet herald herb herd hero heron hidden high hike hill hint hippo history hive hobby hockey hollow home honey honor hook hope horizon horn horse hotel hound hour house hover hubble huddle hue hug hull human humble humor hungry hunt hurdle hurry hurt husk hut hybrid hymn",
  i: "ice icon idea ideal idle idol igloo ignite ignore ill image imagine immense immune impact import impose improve impulse inch index indoor infant ink inlet inner input insect inside insist inspire install intact intake integer intend intense interest invent invest invite iron island issue item ivory",
  j: "jacket jaguar jam jar jazz jeans jelly jewel jigsaw jingle job join joint joke jolly journal journey joy judge juice jump jungle junior junk just jade jaguar jazz jelly jet jewel job join joke jolly journal journey joy judge juice jump jungle",
  k: "kangaroo kayak keen keep kelp kernel kettle key kick kid kidney kind king kiss kit kite kitten knee kneel knife knight knit knock koala kettle kick kind king kiss kite kitten knee knife knight knit knock",
  l: "ladder lady lake lamp lantern lap large lark laser last latch later laugh lava lawn layer lazy leaf lean learn leather leave lecture ledger leek left leg lemon lend lens leopard lesson letter level lever library license lid life lift light lilac lily limb limit linen link lion lip liquid list listen little live lizard llama load loaf loan lobster local lock lodge loft logic lonely long look loop loose lord lose lot loud lounge love loyal lucid luggage lumber lunar lunch lung lure lush lute luxury lynx lyric",
  m: "magic magnet maid mail main maize major make mammal manage mango manner maple marble march margin marine market marmalade marsh marvel mask mason master match material math matrix matter mature meadow meal mean measure medal media meek meet melon melt member memory menace mend mental mentor menu mercy merge merit merry mesa mesh message metal meteor method metro mew mica middle might mild milk mill mime mind mine mint minute mirror mirth miss mist mitten mix moat mobile mock model modest moisten molar mold mole moment monarch money monitor monk month mood moon moose moral more morning moss motel moth mother motion motor motto mound mount mouse mouth move movie much mud muffin mule mural muse museum mush music muster mutter muzzle myth",
  n: "nail name napkin narrow nasty nation native nature navy near neat neck need needle neighbor neither neon nephew nerve nest net neutral never new next nice niche night nimble nine noble nod noise nomad none noodle noon north nose notable note nothing notice notion novel now nozzle nuclear nugget number nurse nut nutmeg nylon nymph",
  o: "oak oasis oat obey object oboe ocean octave odd odor off offer office often oil old olive olympic omit once onion only onset open opera opinion oppose optic option orange orbit orchard order organ origin ornament orphan ostrich other otter ounce out outcome outer outfit outline output oval oven over owl owner oxen oxygen oyster ozone",
  p: "paddle page pail pain paint pair palace palm panda panel panic pant paper parade parcel pardon park parrot parse part party pass pasta paste pastry patch path patio patrol pattern pause pave paw pay peace peach peak peanut pearl peasant pebble pedal peek peel peer peg pelican pen pencil penny people pepper perfect perfume perhaps period permit person pest pet petal phase phone photo piano pick picnic picture pie piece pier pig pigeon pile pilot pine pink pioneer pipe pirate pitch pivot pizza place plain plan plane planet plant plaster plate play plaza please pledge plenty plot plow pluck plug plum plunge plus pocket poem poet point poise polar pole police polish polite poll pond pony pool popular porch pore port pose post potato pottery pouch pound pour powder power praise prance pray precise predict prefer prepare present press pretend pretty prevent price pride priest prime prince print prior prison private prize probe problem process produce profit program project promise prompt proof proper prose protect proud prove prune public pudding puff pull pulp pulse pumpkin punch pupil puppy pure purple purpose purse push puzzle pyramid",
  q: "quail quaint quake quality quantum quarrel quarry quart quarter quartz quay queen query quest question queue quick quiet quilt quit quiz quota quote quiver quill quilt quiz quote",
  r: "rabbit raccoon race radar radio raft rage raid rail rain raise rake rally ramp ranch random range rapid rare rash rate rather raven raw reach react read ready realm reap rear reason rebel recall receive recipe record recycle reed reef reel refer reflect reform refuge regard region regret regular rehearse reign relax relay relief rely remain remark remedy remember remind remote render rent repair repeat replace reply report rescue research reserve resign resist resolve resort respect respond rest result resume retain retire return reunion reveal revenue reverse review reward rhyme rib ribbon rice rich ride ridge rifle right rigid rigor ring rinse riot ripe ripple risk ritual rival river road roam roar roast robe robin robust rock rocket rod rogue role roll roof rookie room root rope rosary rose rotate rough round route royal rub ruby rude rug ruin rule rumble rumor run runway rural rush rust rustle rut",
  s: "saddle safe sage sail saint salad salmon salon salt salute sample sand sapphire sarcasm sardine sash satin sauce sauna savage save scale scan scare scarf scatter scene scent school science scissors score scout scrap screen screw script scrub sculpt sea seal search season seat secret section secure seed seek seem segment select self sell seminar send senior sense sentence separate sequel series serve session set settle seven severe sew shade shadow shaft shallow share shark sharp shave shear shed sheep sheet shelf shell shelter shield shift shine ship shirt shock shoe shoot shop shore short shout shove show shower shred shrimp shrine shrub shrug shuffle shun shut shy sick side sigh sight sign signal silk silly silver similar simple sin since sing single sink sip siren sister sit six size skate sketch ski skill skin skirt sky slab slack slam slant slap slash slate sled sleep slice slick slide slight slim sling slip slope slot slow slug slumber slump slush small smart smash smell smile smith smoke smooth snack snail snake snap snare snarl snatch sneak sneer sneeze sniff snip snipe snore snorkel snort snout snow snub snug soak soap soar sob soccer social sock soda sofa soft soil solar soldier solid solve some son song soon soothe sorrel sorrow sort soul sound soup sour south space spare spark spawn speak spear special speed spell spend sphere spice spider spike spin spine spiral spirit split spoil spoke sponge spoon sport spot spout spray spread spring sprout spruce spur squad square squash squeeze squirrel stable stack stadium staff stage stair stake stale stalk stall stamp stand staple star stare start state station statue stay steady steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stipulate stir stitch stock stoic stoke stole stone stool stoop stop store storm story stout stove straight strain strand strap straw stray streak stream street stress stretch strict stride strike string strip strive stroke stroll strong structure struggle student studio study stuff stump stun sturdy style subject submit subtle suburb subway succeed such sudden suffer sugar suggest suit suite sulfur sum summer summit sun super supper supply support supreme sure surface surge surplus surprise surround survey survive suspect sustain swallow swamp swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword symbol symptom syrup system",
  t: "table tackle tactic tail take tale talent talk tall tame tank tap tape target tarnish task taste tattoo taunt taxi teach teak team tear tease technical tedious teem teen teeter telegraph telephone telescope tell temper temple tempo tempt ten tenant tend tennis tenor tense tent term terrace terrible test text thank thatch thaw theater theme theory therapy thermal thick thief thigh thin thing think third thorn thorough thought thousand thread threat three thrill thrive throat throne through throw thrust thud thumb thunder thus thwart tick ticket tide tidy tie tiger tight tile till tilt timber time tin tiny tip tire tissue title toast tobacco today toe toffee together toilet token told toll tomato tomb tone tongue tonight tool tooth top topic torch tornado tortoise toss total touch tough tour towel tower town toy trace track trade trail train trait tramp transfer transform transit translate transmit transport trap trash travel tray tread treasure treat tree tremble trench trend trial tribe trick trigger trim trio trip triumph troop trophy trouble trout truce truck true trumpet trunk trust truth try tube tuck tug tuition tulip tumble tuna tune tunnel turkey turn turtle tutor tweak tweed twelve twenty twice twig twin twine twinkle twirl twist two type typhoon typical tyrant",
  u: "ugly ulcer ultimate umbrella unable unaware uncle uncover under undo uniform union unique unit unite unity universe unknown unless unlock until unusual unveil update upgrade uphold upon upper upset urban urge usage use used useful usual utensil utility utmost utter",
  v: "vacant vacuum vague vain vale valid valley valve van vanish vapor various vary vase vast vault veal vector vehicle veil vein velvet vendor venture venue verb verdict verge verify verse version versus very vessel vest veteran veto vex via vial vibrant vice victory video view vigil villa village vine vintage vinyl violin virtual virus visa visible vision visit visual vital vivid vocal voice void volcano volume vote vouch vowel voyage vulgar vulnerable vulture vying",
  w: "wade wafer wage wagon waist wait wake walk wall walnut walrus wander want ward ware warm warn warp warrant warrior wash wasp waste watch water wave wax way weak wealth wear weasel weather weave web wedge weed week weep weigh weird welcome weld welfare well west wet whale wharf wheat wheel when where whip whirl whisk whisper whistle white whole whoop wide widen widow width wield wife wiggle wild willow wilt win wind window wine wing wink winner winter wipe wire wisdom wise wish wit withdraw witness wobble wolf woman wonder wood wool word work world worry worse worship worth wound wrap wrath wreck wrench wrestle wrinkle wrist write wrong yard yarn year yeast yellow yield yoga yoke yolk young youth",
  x: "xray xenon xylem xerox xylophone xenial",
  y: "yard yarn year yeast yellow yield yoga yoke yolk young youth yawn yearn yell yelp yen yesterday yet yield yodel yoga yogurt yoke yolk yonder young youth",
  z: "zany zap zeal zebra zenith zero zest zigzag zinc zipper zone zoo zoom zucchini zany zeal zebra zenith zero zest zigzag zinc zipper zone zoo zoom"
};

export const START_WORDS = [
  "EMBER",
  "HARBOR",
  "MEADOW",
  "LANTERN",
  "WILLOW",
  "ORCHARD",
  "COMPASS",
  "VELVET"
];

function buildWordIndex() {
  const byFirstLetter = new Map();
  const allWords = new Set();

  for (const rawLetter of Object.keys(WORDS_BY_LETTER)) {
    const firstLetter = rawLetter.toUpperCase();
    const bucket = [];
    const seenInBucket = new Set();

    for (const rawWord of WORDS_BY_LETTER[rawLetter].split(" ")) {
      const word = rawWord.trim().toUpperCase();
      if (word.length < 3 || seenInBucket.has(word)) continue;
      seenInBucket.add(word);
      bucket.push(word);
      allWords.add(word);
    }

    bucket.sort();
    byFirstLetter.set(firstLetter, bucket);
  }

  return { byFirstLetter, allWords };
}

const WORD_INDEX = buildWordIndex();

export const DICTIONARY = WORD_INDEX.allWords;
export const WORDS_BY_FIRST_LETTER = WORD_INDEX.byFirstLetter;

export function wordsStartingWith(letter, usedWords) {
  const bucket = WORDS_BY_FIRST_LETTER.get(letter) || [];
  const found = [];
  for (const word of bucket) {
    if (!usedWords.has(word)) found.push(word);
  }
  return found;
}

export function unusedWords(usedWords) {
  const found = [];
  for (const word of DICTIONARY) {
    if (!usedWords.has(word)) found.push(word);
  }
  return found.sort();
}

export function countWordsStartingWith(letter, usedWords) {
  const bucket = WORDS_BY_FIRST_LETTER.get(letter) || [];
  let total = 0;
  for (const word of bucket) {
    if (!usedWords.has(word)) total += 1;
  }
  return total;
}

export function nextLetterOutlook(word, usedWords) {
  if (!word) {
    return { letter: "", options: 0, label: "no next letter yet" };
  }
  const nextUsed = new Set(usedWords);
  nextUsed.add(word);
  const letter = word[word.length - 1];
  const options = countWordsStartingWith(letter, nextUsed);
  let label = "a narrow landing";
  if (options >= 40) label = "a wide landing";
  else if (options >= 15) label = "a kind landing";
  else if (options >= 5) label = "a workable landing";
  else if (options > 0) label = "a tight landing";
  else label = "a wild spark landing";
  return { letter, options, label };
}

export function landingBonusFor(word, usedWords) {
  const outlook = nextLetterOutlook(word, usedWords);
  if (outlook.options >= 40) return 3;
  if (outlook.options >= 15) return 2;
  if (outlook.options >= 5) return 1;
  return 0;
}

export function dictionaryStats() {
  const byLetter = {};
  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    byLetter[letter] = (WORDS_BY_FIRST_LETTER.get(letter) || []).length;
  }
  return {
    totalWords: DICTIONARY.size,
    byLetter,
    startWords: START_WORDS.slice()
  };
}
