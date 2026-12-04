import assert from "node:assert/strict";
import test from "node:test";

import {
  TARGET_SCORE,
  TOTAL_TURNS,
  bestHintWord,
  createGame,
  currentCharm,
  hintWord,
  legalWordsFor,
  scoreBreakdown,
  scorePace,
  submitWord
} from "../game/src/chain-game.js";
import { CHARMS, chooseCharmForTurn, countCharmMatches } from "../game/src/charms.js";
import { appendLetter, handleKeyPress } from "../game/src/input-controls.js";
import {
  DICTIONARY,
  dictionaryStats,
  landingBonusFor,
  nextLetterOutlook,
  wordsStartingWith
} from "../game/src/word-bank.js";

function fakeActions() {
  return {
    submits: 0,
    hints: 0,
    restarts: 0,
    submit() {
      this.submits += 1;
    },
    hint() {
      this.hints += 1;
    },
    restart() {
      this.restarts += 1;
    }
  };
}

test("H and N type letters from an empty box instead of firing shortcuts", () => {
  const state = { typed: "", finished: false };
  const actions = fakeActions();

  assert.deepEqual(handleKeyPress(state, { key: "h" }, actions), {
    handled: true,
    action: "letter"
  });
  assert.equal(state.typed, "H");
  assert.equal(actions.hints, 0);

  state.typed = "";
  assert.deepEqual(handleKeyPress(state, { key: "N" }, actions), {
    handled: true,
    action: "letter"
  });
  assert.equal(state.typed, "N");
  assert.equal(actions.restarts, 0);
});

test("hint and restart shortcuts are non-letter keys", () => {
  const state = { typed: "R", finished: false };
  const actions = fakeActions();

  assert.equal(handleKeyPress(state, { key: "?" }, actions).action, "hint");
  assert.equal(handleKeyPress(state, { key: "F2" }, actions).action, "restart");
  assert.equal(actions.hints, 1);
  assert.equal(actions.restarts, 1);
  assert.equal(state.typed, "R");
});

test("on-screen letters use the same append rule as physical keys", () => {
  const state = { typed: "", finished: false };
  assert.equal(appendLetter(state, "H"), true);
  assert.equal(appendLetter(state, "N"), true);
  assert.equal(state.typed, "HN");
  assert.equal(appendLetter(state, "1"), false);
});

test("every required letter gets a feasible charm", () => {
  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const legalWords = wordsStartingWith(letter, new Set());
    const choice = chooseCharmForTurn({
      turnIndex: 0,
      seed: 7,
      legalWords,
      previousCharmId: ""
    });
    assert.equal(choice.feasible, true, letter + " should have a feasible charm");
    assert.ok(choice.matches > 0, letter + " charm should have matching words");
    assert.equal(countCharmMatches(choice.charm, legalWords), choice.matches);
  }
});

test("known impossible charms are not dealt", () => {
  const eChoice = chooseCharmForTurn({
    turnIndex: 1,
    seed: 3,
    legalWords: wordsStartingWith("E", new Set()),
    previousCharmId: ""
  });
  assert.notEqual(eChoice.charm.id, "no-e");

  const xChoice = chooseCharmForTurn({
    turnIndex: 2,
    seed: 3,
    legalWords: wordsStartingWith("X", new Set()),
    previousCharmId: ""
  });
  assert.notEqual(xChoice.charm.id, "double-trouble");
});

test("a new game always opens with a feasible charm and legal words", () => {
  for (let seed = 0; seed < 40; seed += 1) {
    const state = createGame(seed);
    const legalWords = legalWordsFor(state);
    assert.ok(legalWords.length > 0);
    assert.equal(state.charmFeasible, true);
    assert.ok(legalWords.some((word) => currentCharm(state).meets(word)));
    assert.equal(state.nextOptions, legalWords.length);
  }
});

test("score breakdown includes length, rare letters, landing, charm and flare", () => {
  const state = createGame(0);
  const word = bestHintWord(state);
  const parts = scoreBreakdown(state, word);
  assert.equal(
    parts.total,
    parts.base + parts.rare + parts.landing + parts.charmPoints + parts.flarePoints
  );
  assert.ok(parts.base >= 6);
  assert.ok(parts.outlook.options >= 0);
});

test("kind landings pay more than narrow landings", () => {
  const used = new Set(["EMBER"]);
  assert.ok(landingBonusFor("RABBIT", used) > landingBonusFor("RADIOX", used));
  assert.equal(nextLetterOutlook("RABBIT", used).letter, "T");
  assert.ok(nextLetterOutlook("RABBIT", used).options > nextLetterOutlook("RADIOX", used).options);
});

test("submitWord advances the chain and deals the next fair charm", () => {
  const state = createGame(8);
  const word = bestHintWord(state);
  const scoreBefore = state.score;
  submitWord(state, word);
  assert.equal(state.turnIndex, 1);
  assert.ok(state.score > scoreBefore);
  assert.equal(state.chain[state.chain.length - 1].word, word);
  assert.equal(state.charmFeasible, true);
  assert.match(state.feedback, /Next letter|wild spark/);
});

test("invalid words do not consume a turn", () => {
  const state = createGame(0);
  submitWord(state, "ZZZ");
  assert.equal(state.turnIndex, 0);
  assert.equal(state.score, 0);
  assert.equal(state.feedbackKind, "bad");
});

test("hint returns a legal word and explains the follow-up count", () => {
  const state = createGame(4);
  const hint = hintWord(state);
  assert.ok(DICTIONARY.has(hint));
  assert.ok(legalWordsFor(state).includes(hint));
  assert.match(state.feedback, /follow-up words/);
  assert.equal(state.hintCount, 1);
});

test("score pace is readable at the start and after a strong turn", () => {
  const state = createGame(0);
  assert.match(scorePace(state), new RegExp(String(TARGET_SCORE)));
  submitWord(state, bestHintWord(state));
  assert.match(scorePace(state), /pace|Lantern/);
});

test("dictionary covers every starting letter", () => {
  const stats = dictionaryStats();
  assert.ok(stats.totalWords > 1000);
  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    assert.ok(stats.byLetter[letter] >= 5, letter + " needs follow-up words");
  }
});

test("hint-guided games finish with feasible charms on every turn", () => {
  let totalScore = 0;
  let games = 0;
  for (let seed = 0; seed < 60; seed += 1) {
    const state = createGame(seed);
    while (!state.finished) {
      assert.equal(state.charmFeasible, true);
      const word = bestHintWord(state);
      assert.ok(word, "seed " + seed + " should always have a legal word");
      submitWord(state, word);
    }
    assert.equal(state.turnIndex, TOTAL_TURNS);
    totalScore += state.score;
    games += 1;
  }
  assert.ok(totalScore / games > TARGET_SCORE * 0.8);
});

test("charm catalogue stays small and readable", () => {
  assert.equal(CHARMS.length, 8);
  for (const charm of CHARMS) {
    assert.ok(charm.name.length > 2);
    assert.ok(charm.rule.length > 10);
    assert.ok(charm.bonus >= 5 && charm.bonus <= 12);
  }
});
