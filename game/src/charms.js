// Charm cards: the rotating extra rule that makes each Chainlight turn
// different. Each charm knows how to test a word and what it pays.

const VOWELS = new Set(["A", "E", "I", "O", "U"]);

function countVowels(word) {
  let total = 0;
  for (const letter of word) if (VOWELS.has(letter)) total++;
  return total;
}

function hasDoubleLetter(word) {
  for (let i = 1; i < word.length; i++) {
    if (word[i] === word[i - 1]) return true;
  }
  return false;
}

export const CHARMS = [
  {
    id: "double-trouble",
    name: "Double Trouble",
    rule: "Word contains a double letter, like OTTER.",
    bonus: 8,
    meets: (word) => hasDoubleLetter(word)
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
    bonus: 10,
    meets: (word) => word.length >= 6
  },
  {
    id: "vowel-song",
    name: "Vowel Song",
    rule: "Word holds at least 3 vowels (A E I O U).",
    bonus: 6,
    meets: (word) => countVowels(word) >= 3
  },
  {
    id: "rare-spark",
    name: "Rare Spark",
    rule: "Word contains J, Q, X or Z.",
    bonus: 10,
    meets: (word) => /[JQXZ]/.test(word)
  },
  {
    id: "soft-landing",
    name: "Soft Landing",
    rule: "Word ends with a vowel.",
    bonus: 6,
    meets: (word) => VOWELS.has(word[word.length - 1])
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
    meets: (word) => word.length > 2 && word[0] === word[word.length - 1]
  }
];

export function charmForTurn(turnIndex, seed) {
  const offset = ((seed % CHARMS.length) + CHARMS.length) % CHARMS.length;
  return CHARMS[(turnIndex + offset) % CHARMS.length];
}
