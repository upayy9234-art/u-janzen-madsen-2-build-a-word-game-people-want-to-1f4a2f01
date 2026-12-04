// Player input for Chainlight.
//
// Keyboard rule that matters: every A-Z key types its letter. Hint and
// restart live on buttons plus non-letter keys, so words beginning with H
// or N can be typed from an empty box just like any other word.

import { submitWord, hintWord } from "./chain-game.js";
import { renderBoard } from "./board-view.js";

const KEY_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
export const MAX_TYPED_LENGTH = 12;

export function appendLetter(state, letter) {
  if (state.finished) return false;
  if (!/^[A-Z]$/.test(letter)) return false;
  if (state.typed.length >= MAX_TYPED_LENGTH) return false;
  state.typed += letter;
  return true;
}

export function handleKeyPress(state, event, actions) {
  const key = event.key || "";
  if (event.metaKey || event.ctrlKey || event.altKey) {
    return { handled: false, action: "ignored" };
  }

  if (key === "Enter") {
    actions.submit();
    return { handled: true, action: "submit" };
  }
  if (key === "Backspace") {
    state.typed = state.typed.slice(0, -1);
    return { handled: true, action: "erase", preventDefault: true };
  }
  if (key === "Escape") {
    state.typed = "";
    return { handled: true, action: "clear" };
  }
  if (key === "?" || key === "F1") {
    actions.hint();
    return { handled: true, action: "hint", preventDefault: key === "F1" };
  }
  if (key === "F2") {
    actions.restart();
    return { handled: true, action: "restart", preventDefault: true };
  }
  if (/^[a-zA-Z]$/.test(key)) {
    const typed = appendLetter(state, key.toUpperCase());
    return { handled: typed, action: typed ? "letter" : "ignored" };
  }
  return { handled: false, action: "ignored" };
}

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
      key.setAttribute("aria-label", "Type letter " + letter);
      key.addEventListener("click", () => {
        if (appendLetter(state, letter)) refresh();
      });
      rowElement.appendChild(key);
    }
    holder.appendChild(rowElement);
  }
}

function onClick(id, handler) {
  const element = document.getElementById(id);
  if (element) element.addEventListener("click", handler);
}

export function wireControls(state, restart) {
  const refresh = () => renderBoard(state);
  const actions = {
    submit() {
      submitWord(state, state.typed);
      refresh();
    },
    hint() {
      hintWord(state);
      refresh();
    },
    restart() {
      restart();
    }
  };

  buildKeyboard(state, refresh);
  onClick("play-button", actions.submit);
  onClick("clear-button", () => {
    state.typed = "";
    refresh();
  });
  onClick("hint-button", actions.hint);
  onClick("new-button", actions.restart);
  onClick("again-button", actions.restart);

  document.addEventListener("keydown", (event) => {
    const result = handleKeyPress(state, event, actions);
    if (result.preventDefault) event.preventDefault();
    if (result.action === "letter" || result.action === "erase" || result.action === "clear") {
      refresh();
    }
  });
}
