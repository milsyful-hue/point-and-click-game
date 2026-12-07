// shots.js — deterministic screenshot states for ?shot=start|play|end.
// Each forces the game into a fixed, fully-rendered moment so the three
// screenshots are real renders of the game's own code, not mock-ups.

import { addClue } from './state.js';

export function applyShotState(state, shot) {
  state.shot = shot;
  state.shotTime = 1.7; // a frozen animation time: glows mid-pulse, cat mid-breath
  if (shot === 'start') {
    state.phase = 'start';
    state.dialogue = null;
    state.journalOpen = false;
  } else if (shot === 'play') {
    state.phase = 'play';
    // Mid-game: oil and key links done, the Moon Gear found, gear not yet fitted.
    state.chainDone = 2;
    state.hasGear = true;
    state.selectedItem = 'gear';
    state.hoveredHotspot = 'clock';
    state.dialogue = {
      speaker: 'Lira',
      text: 'The Moon Gear slides home next — I can feel the clock holding its breath. But first, let me look at it properly.',
    };
    addClue(state, 'clock', 'The Great Clock stopped at midnight. Its gears are dry as old bones, and the moon gear is missing.');
    addClue(state, 'cabinet', "The cabinet is locked. Master Anselm keeps his spare gears inside — the key must be somewhere close.");
    addClue(state, 'workbench', "The workbench smells of oil and brass. Anselm's tools are laid out in perfect rows, as always.");
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.clicks = 14;
    state.journalOpen = false;
  } else if (shot === 'end') {
    state.phase = 'win';
    state.chainDone = 4;
    state.hasGear = true;
    state.clockWound = true;
    state.selectedItem = null;
    state.hoveredHotspot = null;
    state.dialogue = null;
    state.journalOpen = false;
    state.winStats = { clicks: 23, hintsUsed: 1 };
    addClue(state, 'clock', 'The Great Clock stopped at midnight. Its gears are dry as old bones, and the moon gear is missing.');
    addClue(state, 'cabinet', "The cabinet is locked. Master Anselm keeps his spare gears inside — the key must be somewhere close.");
    addClue(state, 'workbench', "The workbench smells of oil and brass. Anselm's tools are laid out in perfect rows, as always.");
    addClue(state, 'portrait', "Master Anselm's portrait watches the room. 'A clockmaker's apprentice never gives up,' he used to say.");
    addClue(state, 'window', 'The moon hangs over the festival square. The lanterns below are dark, waiting for dawn.');
    addClue(state, 'cat', 'Miso the cat sleeps through everything, even the end of the world. Especially the end of the world.');
    state.hintsLeft = 2;
    state.hintsUsed = 1;
  }
}
