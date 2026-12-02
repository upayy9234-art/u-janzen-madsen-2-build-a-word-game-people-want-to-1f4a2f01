// Chainlight turn logic: chain rule, dictionary checks, scoring with a
// readable breakdown, charm streaks, hints, and the win or lose ending.

import { DICTIONARY, START_WORDS, wordsStartingWith } from "./word-bank.js";
import { charmForTurn } from "./charms.js";

export const TOTAL_TURNS = 10;
export const TARGET_SCORE = 150;
export const HINT_COST = 4;

const RARE_POINTS = { J: 4, Q: 4, X: 4, Z: 4, K: 2, V: 2 };

function rarePointsFor(word) {
  let total = 0;
  for (const letter of word) total += RARE_POINTS[letter] || 0;
  return total;
}

function refreshRequiredLetter(state) {
  const last = state.chain[state.chain.length - 1].word;
  const letter = last[last.length - 1];
  const options = wordsStartingWith(letter, state.usedWords);
  state.requiredLetter = options.length > 0 ? letter : null;
  state.wildSpark = options.length === 0;
}

export function createGame(seed) {
  const startWord = START_WORDS[Math.abs(seed) % START_WORDS.length];
  const state = {
    seed,
    chain: [{ word: startWord, points: 0, isStart: true }],
    usedWords: new Set([startWord]),
    typed: "",
    score: 0,
    turnIndex: 0,
    charmStreak: 0,
    bestWord: "",
    bestPoints: 0,
    finished: false,
    won: false,
    feedback: "",
    feedbackKind: "",
    lastPlay: "No word played yet. The chain starts at " + startWord + ".",
    requiredLetter: null,
    wildSpark: false
  };
  refreshRequiredLetter(state);
  return state;
}

export function currentCharm(state) {
  return charmForTurn(state.turnIndex, state.seed);
}

export function scoreBreakdown(state, word) {
  const charm = currentCharm(state);
  const base = word.length * 2;
  const rare = rarePointsFor(word);
  const charmMet = charm.meets(word);
  const charmPoints = charmMet ? charm.bonus : 0;
  const nextStreak = charmMet ? state.charmStreak + 1 : 0;
  const flarePoints = charmMet && nextStreak % 3 === 0 ? 5 : 0;
  return {
    base,
    rare,
    charmMet,
    charmPoints,
    flarePoints,
    nextStreak,
    total: base + rare + charmPoints + flarePoints
  };
}

function describeBreakdown(word, parts, charm) {
  const bits = ["length +" + parts.base];
  if (parts.rare > 0) bits.push("rare letters +" + parts.rare);
  bits.push(parts.charmMet ? "charm " + charm.name + " +" + parts.charmPoints : "charm missed");
  if (parts.flarePoints > 0) bits.push("chain flare +" + parts.flarePoints);
  return word + " scores " + parts.total + " (" + bits.join(", ") + ").";
}

export function submitWord(state, rawWord) {
  if (state.finished) return state;
  const word = (rawWord || "").toUpperCase().trim();
  const charm = currentCharm(state);

  if (word.length < 3) {
    state.feedback = "Words need at least 3 letters.";
    state.feedbackKind = "bad";
    return state;
  }
  if (!/^[A-Z]+$/.test(word)) {
    state.feedback = "Letters only, please.";
    state.feedbackKind = "bad";
    return state;
  }
  if (state.requiredLetter && !word.startsWith(state.requiredLetter)) {
    state.feedback = "The chain needs a word starting with " + state.requiredLetter + ".";
    state.feedbackKind = "bad";
    return state;
  }
  if (state.usedWords.has(word)) {
    state.feedback = word + " is already in the chain. Find a fresh word.";
    state.feedbackKind = "bad";
    return state;
  }
  if (!DICTIONARY.has(word)) {
    state.feedback = word + " is not in the Chainlight dictionary.";
    state.feedbackKind = "bad";
    return state;
  }

  const parts = scoreBreakdown(state, word);
  state.score += parts.total;
  state.charmStreak = parts.nextStreak;
  state.usedWords.add(word);
  state.chain.push({ word, points: parts.total, isStart: false });
  if (parts.total > state.bestPoints) {
    state.bestPoints = parts.total;
    state.bestWord = word;
  }
  state.lastPlay = describeBreakdown(word, parts, charm);
  state.feedback = parts.charmMet
    ? "Charm met. " + state.lastPlay
    : "Played, but the charm slipped away. " + state.lastPlay;
  state.feedbackKind = parts.charmMet ? "good" : "";
  state.typed = "";
  state.turnIndex += 1;

  if (state.turnIndex >= TOTAL_TURNS) {
    state.finished = true;
    state.won = state.score >= TARGET_SCORE;
    state.feedback = state.won
      ? "Ten turns done and the lantern is lit."
      : "Ten turns done. The chain faded just short of the light.";
    state.feedbackKind = state.won ? "good" : "bad";
  } else {
    refreshRequiredLetter(state);
    if (state.wildSpark) {
      state.feedback += " No dictionary word starts with that letter, so a wild spark lets you play any letter.";
    }
  }
  return state;
}

export function hintWord(state) {
  if (state.finished) return null;
  const letter = state.requiredLetter;
  const pool = letter ? wordsStartingWith(letter, state.usedWords) : [...DICTIONARY];
  let best = null;
  let bestScore = -1;
  for (const word of pool) {
    if (state.usedWords.has(word)) continue;
    const parts = scoreBreakdown(state, word);
    const friendlyEnd = "AEIOU".includes(word[word.length - 1]) ? 1 : 0;
    const value = parts.total * 2 + friendlyEnd;
    if (value > bestScore) {
      bestScore = value;
      best = word;
    }
  }
  if (best) {
    state.score = Math.max(0, state.score - HINT_COST);
    state.feedback = "Hint: try " + best + " (−" + HINT_COST + " points).";
    state.feedbackKind = "";
  }
  return best;
}
