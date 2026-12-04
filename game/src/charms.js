// Charm cards for Chainlight.
//
// A charm is a small extra rule for one turn. The important balance rule in
// this version is fairness: a charm is only dealt when the current chain
// letter has real dictionary words that can meet it. That keeps the bonus
// tempting without asking for an impossible word, such as "no E" on a turn
// where every legal word must start with E.

const VOWEL_SET = new Set(["A", "E", "I", "O", "U"]);
const RARE_SET = new Set(["J", "Q", "X", "Z"]);

function vowelCount(word) {
  let total = 0;
  for (const letter of word) {
    if (VOWEL_SET.has(letter)) total += 1;
  }
  return total;
}

function hasAdjacentPair(word) {
  for (let index = 1; index < word.length; index += 1) {
    if (word[index] === word[index - 1]) return true;
  }
  return false;
}

function hasRareLetter(word) {
  for (const letter of word) {
    if (RARE_SET.has(letter)) return true;
  }
  return false;
}

function startsAndEndsTogether(word) {
  return word.length > 2 && word[0] === word[word.length - 1];
}

export const CHARMS = [
  {
    id: "double-trouble",
    name: "Double Trouble",
    rule: "Word contains a double letter, like OTTER.",
    bonus: 8,
    meets: (word) => hasAdjacentPair(word)
  },
  {
    id: "no-e",
    name: "No E Allowed",
    rule: "Word contains no letter E at all.",
    bonus: 6,
    meets: (word) => !word.includes("E")
  },
  {
    id: "long-haul",
    name: "Long Haul",
    rule: "Word is 6 or more letters long.",
    bonus: 9,
    meets: (word) => word.length >= 6
  },
  {
    id: "vowel-song",
    name: "Vowel Song",
    rule: "Word holds at least 3 vowels (A E I O U).",
    bonus: 6,
    meets: (word) => vowelCount(word) >= 3
  },
  {
    id: "rare-spark",
    name: "Rare Spark",
    rule: "Word contains J, Q, X or Z.",
    bonus: 10,
    meets: (word) => hasRareLetter(word)
  },
  {
    id: "soft-landing",
    name: "Soft Landing",
    rule: "Word ends with a vowel.",
    bonus: 5,
    meets: (word) => VOWEL_SET.has(word[word.length - 1])
  },
  {
    id: "short-sweet",
    name: "Short and Sweet",
    rule: "Word is exactly 4 letters long.",
    bonus: 7,
    meets: (word) => word.length === 4
  },
  {
    id: "twin-ends",
    name: "Twin Ends",
    rule: "Word starts and ends with the same letter.",
    bonus: 12,
    meets: (word) => startsAndEndsTogether(word)
  }
];

export function countCharmMatches(charm, words) {
  let matches = 0;
  for (const word of words) {
    if (charm.meets(word)) matches += 1;
  }
  return matches;
}

export function charmMatchCounts(words) {
  return CHARMS.map((charm) => ({
    charm,
    matches: countCharmMatches(charm, words)
  }));
}

function rotatedCharms(seed, turnIndex) {
  const start = ((seed + turnIndex * 3) % CHARMS.length + CHARMS.length) % CHARMS.length;
  const ordered = [];
  for (let offset = 0; offset < CHARMS.length; offset += 1) {
    ordered.push(CHARMS[(start + offset) % CHARMS.length]);
  }
  return ordered;
}

export function chooseCharmForTurn(options) {
  const turnIndex = options.turnIndex || 0;
  const seed = options.seed || 0;
  const legalWords = options.legalWords || [];
  const previousCharmId = options.previousCharmId || "";
  const minimumChoices = options.minimumChoices || 3;
  const counts = charmMatchCounts(legalWords);
  const byId = new Map(counts.map((entry) => [entry.charm.id, entry]));
  const ordered = rotatedCharms(seed, turnIndex).map((charm) => byId.get(charm.id));

  const roomy = ordered.filter((entry) => entry.matches >= minimumChoices);
  const roomyWithoutRepeat = roomy.filter((entry) => entry.charm.id !== previousCharmId);
  if (roomyWithoutRepeat.length > 0) {
    return {
      charm: roomyWithoutRepeat[0].charm,
      matches: roomyWithoutRepeat[0].matches,
      feasible: true,
      roomyChoices: roomy.length
    };
  }
  if (roomy.length > 0) {
    return {
      charm: roomy[0].charm,
      matches: roomy[0].matches,
      feasible: true,
      roomyChoices: roomy.length
    };
  }

  const possible = ordered
    .filter((entry) => entry.matches > 0)
    .sort((left, right) => right.matches - left.matches || right.charm.bonus - left.charm.bonus);
  if (possible.length > 0) {
    return {
      charm: possible[0].charm,
      matches: possible[0].matches,
      feasible: true,
      roomyChoices: 0
    };
  }

  const fallback = ordered[0] || { charm: CHARMS[0], matches: 0 };
  return {
    charm: fallback.charm,
    matches: fallback.matches,
    feasible: false,
    roomyChoices: 0
  };
}

export function describeCharmFairness(choice) {
  if (!choice || !choice.charm) return "A fair charm is being dealt.";
  if (!choice.feasible) return "Wild spark turn: play any dictionary word.";
  if (choice.matches === 1) return "Fair charm: 1 dictionary word can meet it.";
  return "Fair charm: " + choice.matches + " dictionary words can meet it.";
}

export function charmForTurn(turnIndex, seed) {
  return rotatedCharms(seed, turnIndex)[0];
}
