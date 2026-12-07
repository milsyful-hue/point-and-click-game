// hints.js — Lantern Hints: a lantern button that lights the way to the next
// Gear Chain link. Three hints per game, counted on screen, and each hint is
// written for the exact step Lira is stuck on.

import { HINT_LINES, MAX_HINTS } from './config.js';
import { sayHint, sayNoHintsLeft } from './dialogue.js';
import { useHint } from './state.js';

export function hintButtonRect() {
  return { x: 1150, y: 8, w: 118, h: 32 };
}

export function hintsLeft(state) {
  return state.hintsLeft;
}

export function nextHintText(state) {
  const step = Math.min(state.chainDone, HINT_LINES.length - 1);
  return HINT_LINES[step];
}

// Spend one hint (if any remain) and speak it through the dialogue box.
export function askForHint(state) {
  if (state.hintsLeft <= 0) {
    sayNoHintsLeft(state);
    return false;
  }
  useHint(state);
  sayHint(state, nextHintText(state));
  return true;
}

export function hintCounterLabel(state) {
  return `Hints ${state.hintsLeft}/${MAX_HINTS}`;
}
