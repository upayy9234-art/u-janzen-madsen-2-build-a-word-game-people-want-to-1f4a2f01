// Player input: physical keyboard, clickable letter keys, and the
// Play, Clear, Hint, and New game buttons.

import { submitWord, hintWord } from "./chain-game.js";
import { renderBoard } from "./board-view.js";

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

function buildKeyboard(state, refresh) {
  const holder = document.getElementById("keyboard");
  holder.textContent = "";
  for (const row of KEY_ROWS) {
    const rowElement = document.createElement("div");
    rowElement.className = "keyboard-row";
    for (const letter of row) {
      const key = document.createElement("button");
      key.type = "button";
      key.className = "key";
      key.textContent = letter;
      key.addEventListener("click", () => {
        if (state.finished) return;
        if (state.typed.length < 12) state.typed += letter;
        refresh();
      });
      rowElement.appendChild(key);
    }
    holder.appendChild(rowElement);
  }
}

export function wireControls(state, restart) {
  const refresh = () => renderBoard(state);
  buildKeyboard(state, refresh);

  document.getElementById("play-button").addEventListener("click", () => {
    submitWord(state, state.typed);
    refresh();
  });
  document.getElementById("clear-button").addEventListener("click", () => {
    state.typed = "";
    refresh();
  });
  document.getElementById("hint-button").addEventListener("click", () => {
    hintWord(state);
    refresh();
  });
  document.getElementById("new-button").addEventListener("click", () => restart());
  document.getElementById("again-button").addEventListener("click", () => restart());

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === "Enter") {
      submitWord(state, state.typed);
    } else if (key === "Backspace") {
      state.typed = state.typed.slice(0, -1);
      event.preventDefault();
    } else if (key === "Escape") {
      state.typed = "";
    } else if (/^[a-zA-Z]$/.test(key)) {
      const letter = key.toUpperCase();
      if (letter === "H" && state.typed.length === 0) {
        hintWord(state);
      } else if (letter === "N" && state.typed.length === 0) {
        restart();
        return;
      } else if (!state.finished && state.typed.length < 12) {
        state.typed += letter;
      }
    } else {
      return;
    }
    refresh();
  });
}
