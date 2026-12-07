// state.js — the whole game state in one plain object, and the small verbs that
// change it. Nothing here draws anything; render.js reads this, main.js writes it.

import { ITEMS, MAX_HINTS } from './config.js';

export function createGameState() {
  return {
    phase: 'start', // 'start' | 'play' | 'win'
    time: 0, // seconds since the game opened; drives idle animation
    clicks: 0,
    hintsUsed: 0,
    hintsLeft: MAX_HINTS,
    chainDone: 0, // how many of the 4 Gear Chain links are lit (0..4)
    hasGear: false, // the Moon Gear has been found and joined the inventory
    selectedItem: null, // id of the inventory item currently in Lira's hand
    dialogue: null, // { speaker, text } shown in the dialogue box, or null
    journalOpen: false,
    clues: [], // { title, text, when } in discovery order
    clueSeen: {}, // hotspot id -> true once its clue was journaled
    hoveredHotspot: null,
    hoveredItem: null,
    mouse: { x: -1, y: -1 },
    clockWound: false,
    winStats: null, // { clicks, hintsUsed } frozen at the moment of winning
    shot: null, // 'start' | 'play' | 'end' when a screenshot state is forced
    shotTime: 0, // frozen animation time for deterministic screenshots
  };
}

// Add a clue to the Clue Journal, once per hotspot.
export function addClue(state, title, text) {
  if (state.clueSeen[title]) return false;
  state.clueSeen[title] = true;
  state.clues.push({ title, text, when: 'Eve of the Lantern Festival, midnight' });
  return true;
}

export function selectItem(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
}

export function useHint(state) {
  if (state.hintsLeft <= 0) return false;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  return true;
}

export function inventoryItems(state) {
  const items = [ITEMS.key, ITEMS.oil];
  if (state.hasGear) items.push(ITEMS.gear);
  return items;
}

export function isChainComplete(state) {
  return state.chainDone >= 4;
}

// Freeze the win stats at the moment the clock strikes dawn.
export function recordWin(state) {
  state.phase = 'win';
  state.clockWound = true;
  state.winStats = { clicks: state.clicks, hintsUsed: state.hintsUsed };
}
