// Chainlight boot: starts a game, wires the controls, and can stage
// real mid-game and end-game states for the maker's screenshots.

import { createGame, submitWord, scoreBreakdown } from "./chain-game.js";
import { wordsStartingWith, DICTIONARY } from "./word-bank.js";
import { renderBoard } from "./board-view.js";
import { wireControls } from "./input-controls.js";

function seedFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("seed");
  const parsed = raw === null ? NaN : Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : Math.floor(Date.now() / 1000) % 997;
}

function pickStrongWord(state) {
  const pool = state.requiredLetter
    ? wordsStartingWith(state.requiredLetter, state.usedWords)
    : [...DICTIONARY].filter((word) => !state.usedWords.has(word));
  let best = null;
  let bestValue = -1;
  for (const word of pool) {
    const parts = scoreBreakdown(state, word);
    const friendlyEnd = "AEIOU".includes(word[word.length - 1]) ? 2 : 0;
    const longWordDrag = Math.max(0, word.length - 7) * 5;
    const value = parts.total * 3 + friendlyEnd + word.length - longWordDrag;
    if (value > bestValue) {
      bestValue = value;
      best = word;
    }
  }
  return best;
}

function stageScreenshot(state) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  const moves = { howto: 0, play: 2, bonus: 4, end: 10 }[shot];
  if (moves === undefined) return;
  for (let i = 0; i < moves && !state.finished; i++) {
    const word = pickStrongWord(state);
    if (!word) break;
    submitWord(state, word);
  }
  if (shot === "play" || shot === "bonus") {
    const next = pickStrongWord(state);
    if (next) state.typed = next.slice(0, 3);
  }
}

const state = createGame(seedFromUrl());
stageScreenshot(state);

function restart() {
  const fresh = createGame(seedFromUrl() + Math.floor(Math.random() * 500) + 1);
  Object.assign(state, fresh);
  renderBoard(state);
}

wireControls(state, restart);
renderBoard(state);
