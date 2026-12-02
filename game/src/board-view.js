// Board rendering: turns game state into the visible chain, score,
// charm card, feedback line, and end-of-game summary.

import { TOTAL_TURNS, TARGET_SCORE, currentCharm } from "./chain-game.js";

function element(id) {
  return document.getElementById(id);
}

function renderChain(state) {
  const holder = element("chain-history");
  holder.textContent = "";
  state.chain.forEach((link, index) => {
    if (index > 0) {
      const arrow = document.createElement("span");
      arrow.className = "chain-arrow";
      arrow.textContent = "→";
      holder.appendChild(arrow);
    }
    const chip = document.createElement("span");
    chip.className = link.isStart ? "chain-chip start-chip" : "chain-chip";
    chip.textContent = link.word;
    if (!link.isStart) {
      const points = document.createElement("small");
      points.textContent = "+" + link.points;
      chip.appendChild(points);
    }
    holder.appendChild(chip);
  });
}

function renderTyped(state) {
  const holder = element("typed-word");
  holder.textContent = "";
  if (!state.typed) {
    const hint = document.createElement("span");
    hint.className = "typed-hint";
    hint.textContent = state.requiredLetter
      ? "Type a word starting with " + state.requiredLetter + "…"
      : "Wild spark: type any word…";
    holder.appendChild(hint);
    return;
  }
  for (const letter of state.typed) {
    const tile = document.createElement("span");
    tile.className = "letter-tile";
    tile.textContent = letter;
    holder.appendChild(tile);
  }
}

function renderTurnPips(state) {
  const holder = element("turn-pips");
  holder.textContent = "";
  for (let i = 0; i < TOTAL_TURNS; i++) {
    const pip = document.createElement("span");
    pip.className = i < state.turnIndex ? "turn-pip done" : "turn-pip";
    holder.appendChild(pip);
  }
}

function renderEnd(state) {
  const overlay = element("end-overlay");
  if (!state.finished) {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;
  element("end-title").textContent = state.won ? "The lantern is lit" : "The chain faded";
  element("end-summary").textContent =
    "Final score " + state.score + " of " + TARGET_SCORE + ". " +
    (state.won
      ? "Your chain carried the light all the way home."
      : "So close. Meet more charms and end words on friendly letters to score higher.") +
    (state.bestWord ? " Best word: " + state.bestWord + " (+" + state.bestPoints + ")." : "");
  element("end-chain").textContent = state.chain.map((link) => link.word).join(" → ");
}

export function renderBoard(state) {
  renderChain(state);
  renderTyped(state);
  renderTurnPips(state);
  element("required-letter").textContent = state.requiredLetter || "✦";
  element("turn-count").textContent =
    Math.min(state.turnIndex + 1, TOTAL_TURNS) + " of " + TOTAL_TURNS;
  element("score-value").textContent = String(state.score);
  element("score-fill").style.width =
    Math.min(100, Math.round((state.score / TARGET_SCORE) * 100)) + "%";
  const charm = currentCharm(state);
  element("charm-name").textContent = charm.name;
  element("charm-rule").textContent = charm.rule;
  element("charm-bonus").textContent = "Bonus +" + charm.bonus;
  element("streak-note").textContent =
    state.charmStreak > 0
      ? "Charm streak: " + state.charmStreak + " in a row. Three in a row flares for +5."
      : "Meet three charms in a row for a +5 flare.";
  const feedback = element("feedback");
  feedback.textContent = state.feedback;
  feedback.className = "feedback " + state.feedbackKind;
  element("last-play-text").textContent = state.lastPlay;
  document.querySelectorAll(".key").forEach((key) => {
    key.classList.toggle("required-key", key.textContent === state.requiredLetter);
  });
  renderEnd(state);
}
