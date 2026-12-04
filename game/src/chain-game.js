// Chainlight turn logic.
//
// The chain rule stays simple: every played word starts with the last
// letter of the word before it. The balance work in this version is in the
// details a player can feel: charms are dealt only when they can be met,
// endings that keep the chain alive earn a small landing bonus, and the
// score breakdown says exactly where every point came from.

import {
  DICTIONARY,
  START_WORDS,
  landingBonusFor,
  nextLetterOutlook,
  unusedWords,
  wordsStartingWith
} from "./word-bank.js";
import { chooseCharmForTurn, describeCharmFairness } from "./charms.js";

export const TOTAL_TURNS = 10;
export const TARGET_SCORE = 225;
export const HINT_COST = 3;
export const FLARE_POINTS = 5;

const RARE_POINTS = { J: 4, Q: 4, X: 4, Z: 4, K: 2, V: 2 };
const MAX_RARE_POINTS = 6;
const MAX_WORD_LENGTH = 12;

function rarePointsFor(word) {
  let total = 0;
  for (const letter of word) {
    total += RARE_POINTS[letter] || 0;
    if (total >= MAX_RARE_POINTS) return MAX_RARE_POINTS;
  }
  return total;
}

function lengthPointsFor(word) {
  if (word.length <= 3) return 6;
  if (word.length === 4) return 8;
  if (word.length === 5) return 10;
  if (word.length === 6) return 12;
  if (word.length === 7) return 13;
  if (word.length === 8) return 14;
  return 15;
}

export function legalWordsFor(state) {
  if (state.requiredLetter) {
    return wordsStartingWith(state.requiredLetter, state.usedWords);
  }
  return unusedWords(state.usedWords);
}

function refreshTurn(state) {
  const lastWord = state.chain[state.chain.length - 1].word;
  const lastLetter = lastWord[lastWord.length - 1];
  const options = wordsStartingWith(lastLetter, state.usedWords);
  state.requiredLetter = options.length > 0 ? lastLetter : null;
  state.wildSpark = options.length === 0;
  state.nextOptions = state.wildSpark ? unusedWords(state.usedWords).length : options.length;

  const legalWords = legalWordsFor(state);
  const choice = chooseCharmForTurn({
    turnIndex: state.turnIndex,
    seed: state.seed,
    legalWords,
    previousCharmId: state.previousCharmId
  });
  state.charm = choice.charm;
  state.charmMatches = choice.matches;
  state.charmFeasible = choice.feasible;
  state.charmFairness = describeCharmFairness(choice);
}

export function createGame(seed) {
  const safeSeed = Number.isFinite(seed) ? Math.abs(Math.trunc(seed)) : 0;
  const startWord = START_WORDS[safeSeed % START_WORDS.length];
  const state = {
    seed: safeSeed,
    chain: [{ word: startWord, points: 0, isStart: true }],
    usedWords: new Set([startWord]),
    typed: "",
    score: 0,
    turnIndex: 0,
    charmStreak: 0,
    charmsMet: 0,
    bestWord: "",
    bestPoints: 0,
    finished: false,
    won: false,
    feedback: "",
    feedbackKind: "",
    lastPlay: "No word played yet. The chain starts at " + startWord + ".",
    requiredLetter: null,
    nextOptions: 0,
    wildSpark: false,
    charm: null,
    charmMatches: 0,
    charmFeasible: false,
    charmFairness: "",
    previousCharmId: "",
    hintCount: 0
  };
  refreshTurn(state);
  return state;
}

export function currentCharm(state) {
  return state.charm;
}

export function scoreBreakdown(state, word) {
  const cleanWord = (word || "").toUpperCase();
  const charm = currentCharm(state);
  const base = lengthPointsFor(cleanWord);
  const rare = rarePointsFor(cleanWord);
  const landing = landingBonusFor(cleanWord, state.usedWords);
  const outlook = nextLetterOutlook(cleanWord, state.usedWords);
  const charmMet = Boolean(charm && charm.meets(cleanWord));
  const charmPoints = charmMet ? charm.bonus : 0;
  const nextStreak = charmMet ? state.charmStreak + 1 : 0;
  const flarePoints = charmMet && nextStreak % 3 === 0 ? FLARE_POINTS : 0;
  return {
    base,
    rare,
    landing,
    outlook,
    charmMet,
    charmPoints,
    flarePoints,
    nextStreak,
    total: base + rare + landing + charmPoints + flarePoints
  };
}

function describeBreakdown(word, parts, charm) {
  const bits = ["length +" + parts.base];
  if (parts.rare > 0) bits.push("rare letters +" + parts.rare);
  if (parts.landing > 0) bits.push("kind landing +" + parts.landing);
  bits.push(
    parts.charmMet
      ? "charm " + charm.name + " +" + parts.charmPoints
      : "charm missed"
  );
  if (parts.flarePoints > 0) bits.push("chain flare +" + parts.flarePoints);
  return word + " scores " + parts.total + " (" + bits.join(", ") + ").";
}

function reject(state, message) {
  state.feedback = message;
  state.feedbackKind = "bad";
  return state;
}

export function submitWord(state, rawWord) {
  if (state.finished) return state;
  const word = (rawWord || "").toUpperCase().trim();
  const charm = currentCharm(state);

  if (word.length < 3) {
    return reject(state, "Words need at least 3 letters.");
  }
  if (word.length > MAX_WORD_LENGTH) {
    return reject(state, "Words can be at most " + MAX_WORD_LENGTH + " letters.");
  }
  if (!/^[A-Z]+$/.test(word)) {
    return reject(state, "Letters only, please.");
  }
  if (state.requiredLetter && !word.startsWith(state.requiredLetter)) {
    return reject(
      state,
      "The chain needs a word starting with " + state.requiredLetter + "."
    );
  }
  if (state.usedWords.has(word)) {
    return reject(state, word + " is already in the chain. Find a fresh word.");
  }
  if (!DICTIONARY.has(word)) {
    return reject(state, word + " is not in the Chainlight dictionary.");
  }

  const parts = scoreBreakdown(state, word);
  state.score += parts.total;
  state.charmStreak = parts.nextStreak;
  if (parts.charmMet) state.charmsMet += 1;
  state.previousCharmId = charm ? charm.id : "";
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
    refreshTurn(state);
    if (state.wildSpark) {
      state.feedback += " No dictionary word starts with that letter, so a wild spark lets you play any letter.";
    } else {
      state.feedback +=
        " Next letter " + state.requiredLetter + " has " + state.nextOptions + " possible words.";
    }
  }
  return state;
}

export function evaluateWord(state, word) {
  const parts = scoreBreakdown(state, word);
  const outlookValue = Math.min(parts.outlook.options, 50) / 5;
  const charmValue = parts.charmMet ? 5 : 0;
  const longWordDrag = Math.max(0, word.length - 8) * 1.5;
  return parts.total * 3 + outlookValue + charmValue - longWordDrag;
}

export function bestHintWord(state) {
  const pool = legalWordsFor(state);
  let best = null;
  let bestValue = -Infinity;
  for (const word of pool) {
    const value = evaluateWord(state, word);
    if (value > bestValue) {
      bestValue = value;
      best = word;
    }
  }
  return best;
}

export function hintWord(state) {
  if (state.finished) return null;
  const best = bestHintWord(state);
  if (best) {
    state.score = Math.max(0, state.score - HINT_COST);
    state.hintCount += 1;
    const parts = scoreBreakdown(state, best);
    state.feedback =
      "Hint: try " + best + " (−" + HINT_COST + " points). It would score " +
      parts.total + " and leave " + parts.outlook.options + " follow-up words.";
    state.feedbackKind = "";
  }
  return best;
}

export function scorePace(state) {
  const turnsDone = Math.min(state.turnIndex, TOTAL_TURNS);
  const expected = Math.round((TARGET_SCORE * turnsDone) / TOTAL_TURNS);
  const difference = state.score - expected;
  if (state.finished) {
    return state.won ? "Lantern lit." : "Lantern missed by " + (TARGET_SCORE - state.score) + ".";
  }
  if (turnsDone === 0) return "Score " + TARGET_SCORE + " in " + TOTAL_TURNS + " turns.";
  if (difference >= 8) return "Ahead of pace by " + difference + ".";
  if (difference <= -8) return "Behind pace by " + Math.abs(difference) + "; chase the charm.";
  return "On pace for the lantern.";
}
