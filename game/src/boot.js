// Chainlight boot.
//
// Normal play starts from the seed in the page address, or from a small
// time-based seed when no seed is named. Screenshot staging uses the same
// legal-word evaluation as the hint button, so the pictures show real
// mid-game states rather than hand-built board text.

import { bestHintWord, createGame, submitWord } from "./chain-game.js";
import { renderBoard } from "./board-view.js";
import { wireControls } from "./input-controls.js";

function seedFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("seed");
  const parsed = raw === null ? NaN : Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : Math.floor(Date.now() / 1000) % 997;
}

function stagedMoveCount() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  const moves = { howto: 0, play: 2, bonus: 4, end: 10 }[shot];
  return moves === undefined ? null : moves;
}

function stageScreenshot(state) {
  const moves = stagedMoveCount();
  if (moves === null) return;
  for (let index = 0; index < moves && !state.finished; index += 1) {
    const word = bestHintWord(state);
    if (!word) break;
    submitWord(state, word);
  }
  const params = new URLSearchParams(window.location.search);
  const shot = params.get("shot");
  if (shot === "play" || shot === "bonus") {
    const next = bestHintWord(state);
    if (next) state.typed = next.slice(0, 3);
  }
}

const baseSeed = seedFromUrl();
const state = createGame(baseSeed);
let restartCount = 0;
stageScreenshot(state);

function restart() {
  restartCount += 1;
  const fresh = createGame(baseSeed + restartCount * 37);
  Object.assign(state, fresh);
  renderBoard(state);
}

wireControls(state, restart);
renderBoard(state);
