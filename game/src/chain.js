// chain.js — the Gear Chain: the four-link puzzle that restarts the Great Clock.
// Each link names the item and hotspot it needs; this module checks a use,
// advances the chain, and hands the Moon Gear to Lira when the cabinet opens.

import { CHAIN_STEPS } from './config.js';
import { sayChainStep, sayWrongCombo } from './dialogue.js';
import { recordWin } from './state.js';

export function chainSteps() {
  return CHAIN_STEPS;
}

export function nextChainStep(state) {
  return CHAIN_STEPS[state.chainDone] ?? null;
}

// Try to use an inventory item on a hotspot. Returns true when the use
// advanced the chain, false when it earned a witty refusal instead.
export function useItemOnHotspot(state, itemId, hotspotId) {
  const step = nextChainStep(state);
  if (step && step.item === itemId && step.hotspot === hotspotId) {
    advanceChain(state, step);
    return true;
  }
  sayWrongCombo(state, itemId, hotspotId);
  return false;
}

// Try to wind the clock by clicking it with empty hands (the final link).
export function tryWindClock(state) {
  const step = nextChainStep(state);
  if (step && step.id === 'wind' && step.hotspot === 'clock') {
    advanceChain(state, step);
    return true;
  }
  return false;
}

function advanceChain(state, step) {
  state.chainDone += 1;
  if (step.id === 'unlock') state.hasGear = true;
  sayChainStep(state, state.chainDone - 1);
  if (step.id === 'wind') recordWin(state);
}
