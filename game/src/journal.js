// journal.js — the Clue Journal: every clue Lira discovers is written down
// here, dated, in discovery order. Open it with the Journal button or the J key.

export const JOURNAL_PANEL = { x: 290, y: 92, w: 700, h: 500 };

export function journalButtonRect() {
  return { x: 1024, y: 8, w: 118, h: 32 };
}

export function journalEntries(state) {
  return state.clues;
}

export function journalCount(state) {
  return state.clues.length;
}
