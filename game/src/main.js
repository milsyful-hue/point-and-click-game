// main.js — Lira's Midnight Atelier: wiring. Canvas setup, the animation loop,
// mouse and keyboard input, and the click rules that turn a point-and-click
// into the Gear Chain puzzle. ?shot=start|play|end forces a screenshot state.

import { CANVAS_HEIGHT, CANVAS_WIDTH, HOTSPOTS, INTRO_LINES } from './config.js';
import { playClick, playDawnBell, playSuccess } from './audio.js';
import { tryWindClock, useItemOnHotspot } from './chain.js';
import { sayAnselm, sayLook } from './dialogue.js';
import { askForHint, hintButtonRect } from './hints.js';
import { isInInventoryStrip, slotAt } from './inventory.js';
import { journalButtonRect } from './journal.js';
import { render } from './render.js';
import { applyShotState } from './shots.js';
import { addClue, createGameState } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = createGameState();
window.__liraGame = state;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot === 'start' || shot === 'play' || shot === 'end') {
  applyShotState(state, shot);
}

function toCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * CANVAS_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * CANVAS_HEIGHT,
  };
}

function pointInRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function pointInHotspot(x, y, hs) {
  const s = hs.shape;
  if (s.kind === 'circle') {
    const dx = x - s.x;
    const dy = y - s.y;
    return dx * dx + dy * dy <= s.r * s.r;
  }
  return x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h;
}

// Topmost hotspot first: later entries in HOTSPOTS draw on top.
function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    if (pointInHotspot(x, y, HOTSPOTS[i])) return HOTSPOTS[i];
  }
  return null;
}

function announce(text) {
  if (statusEl) statusEl.textContent = text;
}

function beginPlay() {
  state.phase = 'play';
  state.dialogue = { speaker: 'Lira', text: INTRO_LINES[0] };
  announce(INTRO_LINES[0]);
  playClick();
}

function restartGame() {
  const fresh = createGameState();
  Object.assign(state, fresh);
  state.phase = 'start';
  announce('Lira’s Midnight Atelier. Click to begin.');
}

function handleHotspotClick(hs) {
  // First look at a hotspot writes its clue into the Clue Journal.
  addClue(state, hs.label, hs.clue);
  if (state.selectedItem) {
    const before = state.chainDone;
    const advanced = useItemOnHotspot(state, state.selectedItem, hs.id);
    state.selectedItem = advanced ? null : state.selectedItem;
    if (advanced) {
      if (state.phase === 'win') playDawnBell();
      else playSuccess();
    } else {
      playClick();
    }
    announce(state.dialogue ? state.dialogue.text : '');
    return;
  }
  if (hs.id === 'clock' && state.chainDone === 3) {
    if (tryWindClock(state)) {
      playDawnBell();
      announce(state.dialogue ? state.dialogue.text : '');
    }
    return;
  }
  if (hs.id === 'portrait') sayAnselm(state);
  else sayLook(state, hs.id);
  playClick();
  announce(state.dialogue ? state.dialogue.text : '');
}

function handleClick(event) {
  const { x, y } = toCanvasCoords(event);
  state.clicks += 1;

  if (state.phase === 'start') {
    beginPlay();
    return;
  }
  if (state.phase === 'win') {
    restartGame();
    return;
  }

  // The journal overlay eats the click and closes.
  if (state.journalOpen) {
    state.journalOpen = false;
    return;
  }

  // HUD buttons.
  if (pointInRect(x, y, journalButtonRect())) {
    state.journalOpen = true;
    playClick();
    return;
  }
  if (pointInRect(x, y, hintButtonRect())) {
    askForHint(state);
    playClick();
    announce(state.dialogue ? state.dialogue.text : '');
    return;
  }

  // Inventory strip: pick an object up or put it down.
  if (isInInventoryStrip(x, y)) {
    const slot = slotAt(state, x, y);
    if (slot) {
      state.selectedItem = state.selectedItem === slot.item.id ? null : slot.item.id;
      playClick();
    }
    return;
  }

  // An open dialogue box: this click just closes it.
  if (state.dialogue) {
    state.dialogue = null;
    return;
  }

  const hs = hotspotAt(x, y);
  if (hs) {
    handleHotspotClick(hs);
    return;
  }

  // Clicking empty floor puts the held object away.
  state.selectedItem = null;
}

function handleMove(event) {
  const { x, y } = toCanvasCoords(event);
  state.mouse = { x, y };
  if (state.phase !== 'play') {
    canvas.style.cursor = state.phase === 'start' ? 'pointer' : 'default';
    return;
  }
  state.hoveredHotspot = hotspotAt(x, y)?.id ?? null;
  if (isInInventoryStrip(x, y)) {
    const slot = slotAt(state, x, y);
    state.hoveredItem = slot ? slot.item.id : null;
  } else {
    state.hoveredItem = null;
  }
  const overButton = pointInRect(x, y, journalButtonRect()) || pointInRect(x, y, hintButtonRect());
  canvas.style.cursor = state.hoveredHotspot || state.hoveredItem || overButton ? 'pointer' : 'default';
}

function handleKey(event) {
  if (state.phase !== 'play') return;
  const key = event.key.toLowerCase();
  if (key === 'h') {
    askForHint(state);
    announce(state.dialogue ? state.dialogue.text : '');
  } else if (key === 'j') {
    state.journalOpen = !state.journalOpen;
    playClick();
  } else if (key === 'escape') {
    state.journalOpen = false;
    state.dialogue = null;
  }
}

canvas.addEventListener('click', handleClick);
canvas.addEventListener('mousemove', handleMove);
document.addEventListener('keydown', handleKey);

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;
  if (!state.shot) state.time += dt;
  render(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__liraReady = true;
