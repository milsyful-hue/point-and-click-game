// dialogue.js — every word Lira (and Master Anselm) speaks.
// The dialogue box shows one { speaker, text } at a time; this module decides
// which line a click earns, including the witty wrong-combination replies.

import { ANSELM_LINES, CHAIN_LINES, LOOK_LINES, WRONG_FALLBACK, WRONG_LINES } from './config.js';

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function sayLook(state, hotspotId) {
  say(state, 'Lira', LOOK_LINES[hotspotId] ?? 'A quiet corner of the atelier.');
}

// Master Anselm speaks through his portrait — and he remembers what Lira did.
export function sayAnselm(state) {
  const step = Math.min(state.chainDone, ANSELM_LINES.length - 1);
  say(state, 'Master Anselm', ANSELM_LINES[step]);
}

export function sayChainStep(state, stepIndex) {
  say(state, 'Lira', CHAIN_LINES[stepIndex]);
}

export function sayWrongCombo(state, itemId, hotspotId) {
  const key = `${itemId}:${hotspotId}`;
  // Already-solved pairings get their own gentle reminder line.
  const doneKey = `${itemId}:${hotspotId}_done`;
  const text = WRONG_LINES[key] ?? WRONG_LINES[doneKey] ?? WRONG_FALLBACK;
  say(state, 'Lira', text);
}

export function sayHint(state, hintText) {
  say(state, 'Lantern', hintText);
}

export function sayNoHintsLeft(state) {
  say(state, 'Lantern', 'The lantern’s light is spent — no hints left. Trust your hands, Lira. You know this clock.');
}
