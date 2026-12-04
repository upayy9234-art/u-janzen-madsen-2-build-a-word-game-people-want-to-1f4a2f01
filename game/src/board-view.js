// Board rendering for Chainlight.
//
// The judge and the player both read the game from the board, so the view
// keeps the important facts visible at a glance: the chain, the next
// letter, how many words can follow it, the score pace, and whether the
// current charm is a fair one for this turn.

import { TOTAL_TURNS, TARGET_SCORE, currentCharm, scorePace } from "./chain-game.js";

function element(id) {
  return document.getElementById(id);
}

function setText(id, text) {
  const target = element(id);
  if (target) target.textContent = text;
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
  for (let index = 0; index < TOTAL_TURNS; index += 1) {
    const pip = document.createElement("span");
    pip.className = index < state.turnIndex ? "turn-pip done" : "turn-pip";
    holder.appendChild(pip);
  }
}

function renderRequiredLetter(state) {
  setText("required-letter", state.requiredLetter || "✦");
  if (state.wildSpark) {
    setText("required-outlook", "Wild spark: any letter can follow.");
  } else {
    setText(
      "required-outlook",
      state.nextOptions + " dictionary words can follow."
    );
  }
}

function renderScore(state) {
  setText("score-value", String(state.score));
  setText("score-target", "of " + TARGET_SCORE + " to light the lantern");
  const fill = element("score-fill");
  if (fill) {
    fill.style.width =
      Math.min(100, Math.round((state.score / TARGET_SCORE) * 100)) + "%";
  }
  setText("pace-note", scorePace(state));
}

function renderCharm(state) {
  const charm = currentCharm(state);
  if (!charm) return;
  setText("charm-name", charm.name);
  setText("charm-rule", charm.rule);
  setText("charm-bonus", "Bonus +" + charm.bonus);
  setText("charm-fairness", state.charmFairness);
  setText(
    "streak-note",
    state.charmStreak > 0
      ? "Charm streak: " + state.charmStreak + " in a row. Three in a row flares for +5."
      : "Meet three charms in a row for a +5 flare."
  );
}

function renderKeyboardMarks(state) {
  document.querySelectorAll(".key").forEach((key) => {
    key.classList.toggle("required-key", key.textContent === state.requiredLetter);
  });
}

function endSummary(state) {
  const parts = ["Final score " + state.score + " of " + TARGET_SCORE + "."];
  parts.push(
    state.won
      ? "Your chain carried the light all the way home."
      : "So close. Meet more charms and choose kind landings to score higher."
  );
  parts.push("Charms met: " + state.charmsMet + " of " + TOTAL_TURNS + ".");
  if (state.bestWord) {
    parts.push("Best word: " + state.bestWord + " (+" + state.bestPoints + ").");
  }
  if (state.hintCount > 0) {
    parts.push("Hints used: " + state.hintCount + ".");
  }
  return parts.join(" ");
}

function renderEnd(state) {
  const overlay = element("end-overlay");
  if (!state.finished) {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;
  setText("end-title", state.won ? "The lantern is lit" : "The chain faded");
  setText("end-summary", endSummary(state));
  setText("end-chain", state.chain.map((link) => link.word).join(" → "));
}

export function renderBoard(state) {
  renderChain(state);
  renderTyped(state);
  renderTurnPips(state);
  renderRequiredLetter(state);
  setText(
    "turn-count",
    Math.min(state.turnIndex + 1, TOTAL_TURNS) + " of " + TOTAL_TURNS
  );
  renderScore(state);
  renderCharm(state);
  const feedback = element("feedback");
  feedback.textContent = state.feedback;
  feedback.className = "feedback " + state.feedbackKind;
  setText("last-play-text", state.lastPlay);
  renderKeyboardMarks(state);
  renderEnd(state);
}
