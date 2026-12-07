// render.js — everything drawn on top of the painted scene: the HUD with the
// Gear Chain tracker, the hotspot glows and labels, the dialogue box, the
// inventory strip, the Clue Journal overlay, and the start and win screens.

import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  CHAIN_STEPS,
  HOTSPOTS,
  HUD_HEIGHT,
  INVENTORY_HEIGHT,
  INVENTORY_TOP,
  INTRO_LINES,
  ITEMS,
  PALETTE,
  SCENE_BOTTOM,
  WIN_SUBTITLE,
  WIN_TITLE,
} from './config.js';
import { drawInventoryItem, inventorySlots } from './inventory.js';
import { hintButtonRect } from './hints.js';
import { journalButtonRect } from './journal.js';
import { drawScene } from './scene.js';

export function render(ctx, state) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawScene(ctx, state);
  if (state.phase === 'start') {
    drawHotspotGlows(ctx, state);
    drawInventoryStrip(ctx, state);
    drawStartScreen(ctx, state);
    return;
  }
  drawHotspotGlows(ctx, state);
  drawHud(ctx, state);
  if (state.dialogue) drawDialogueBox(ctx, state);
  drawInventoryStrip(ctx, state);
  if (state.journalOpen) drawJournalOverlay(ctx, state);
  if (state.phase === 'win') drawWinScreen(ctx, state);
}

// ---- HUD: title, Gear Chain tracker, Journal and Lantern Hint buttons ----

function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(13, 10, 20, 0.82)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, HUD_HEIGHT);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Lira’s Midnight Atelier', 16, 31);
  drawChainTracker(ctx, state);
  drawTopButton(ctx, journalButtonRect(), '📖 Journal', state.clues.length > 0);
  drawTopButton(ctx, hintButtonRect(), `🏮 Hint ${state.hintsLeft}/3`, state.hintsLeft > 0);
}

function drawTopButton(ctx, r, label, enabled) {
  ctx.fillStyle = enabled ? '#3a2b4d' : '#241a30';
  roundRect(ctx, r.x, r.y, r.w, r.h, 8);
  ctx.fill();
  ctx.strokeStyle = enabled ? PALETTE.brass : '#4a3a5a';
  ctx.lineWidth = 2;
  roundRect(ctx, r.x, r.y, r.w, r.h, 8);
  ctx.stroke();
  ctx.fillStyle = enabled ? PALETTE.parchment : '#8a7a9a';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, r.x + r.w / 2, r.y + 21);
  ctx.textAlign = 'left';
}

function drawChainTracker(ctx, state) {
  const label = 'GEAR CHAIN';
  ctx.fillStyle = PALETTE.brassLight;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(label, 420, 30);
  // Four gear links; lit ones shine gold, the next one pulses.
  const cy = 24;
  for (let i = 0; i < 4; i++) {
    const x = 540 + i * 56;
    const lit = i < state.chainDone;
    const next = i === state.chainDone;
    if (next && state.phase === 'play') {
      const pulse = 0.4 + 0.3 * Math.sin(state.time * 3);
      ctx.fillStyle = `rgba(255, 217, 122, ${pulse})`;
      ctx.beginPath();
      ctx.arc(x, cy, 15, 0, Math.PI * 2);
      ctx.fill();
    }
    drawMiniGear(ctx, x, cy, lit ? PALETTE.gold : '#5a4a6a', 11);
    ctx.fillStyle = lit ? PALETTE.ink : '#c9b8d8';
    ctx.font = 'bold 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), x, cy + 3.5);
    ctx.fillStyle = lit ? PALETTE.gold : '#8a7a9a';
    ctx.font = '10px Georgia, serif';
    ctx.fillText(CHAIN_STEPS[i].short, x, 45);
  }
  ctx.textAlign = 'left';
}

function drawMiniGear(ctx, x, y, color, r) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(r - 2, -3, 6, 6);
  }
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ---- Hotspots: pulsing gold glows and hover labels ----

function drawHotspotGlows(ctx, state) {
  const t = state.shot ? state.shotTime : state.time;
  for (const hs of HOTSPOTS) {
    const hovered = state.hoveredHotspot === hs.id;
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
    ctx.save();
    if (hs.shape.kind === 'circle') {
      ctx.strokeStyle = hovered ? '#ffe9a8' : `rgba(255, 217, 122, ${0.35 + 0.45 * pulse})`;
      ctx.lineWidth = hovered ? 5 : 3;
      ctx.beginPath();
      ctx.arc(hs.shape.x, hs.shape.y, hs.shape.r + (hovered ? 4 : 0), 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeStyle = hovered ? '#ffe9a8' : `rgba(255, 217, 122, ${0.35 + 0.45 * pulse})`;
      ctx.lineWidth = hovered ? 5 : 3;
      roundRect(ctx, hs.shape.x, hs.shape.y, hs.shape.w, hs.shape.h, 10);
      ctx.stroke();
    }
    ctx.restore();
    if (hovered) drawHotspotLabel(ctx, hs);
  }
  // The winding key flashes when it is the next thing to do.
  if (state.chainDone === 3 && state.phase === 'play') {
    ctx.save();
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = PALETTE.gold;
    ctx.fillText('✦ Turn the winding key! ✦', 640, 386);
    ctx.restore();
  }
}

function drawHotspotLabel(ctx, hs) {
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(hs.label).width + 24;
  let x;
  let y;
  if (hs.shape.kind === 'circle') {
    x = hs.shape.x - w / 2;
    y = hs.shape.y - hs.shape.r - 40;
  } else {
    x = hs.shape.x + hs.shape.w / 2 - w / 2;
    y = hs.shape.y - 36;
  }
  x = Math.max(8, Math.min(CANVAS_WIDTH - w - 8, x));
  y = Math.max(HUD_HEIGHT + 4, y);
  ctx.fillStyle = 'rgba(13, 10, 20, 0.9)';
  roundRect(ctx, x, y, w, 28, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, 28, 8);
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.textAlign = 'center';
  ctx.fillText(hs.label, x + w / 2, y + 19);
  ctx.restore();
}

// ---- Dialogue box ----

const DIALOGUE_BOX = { x: 40, y: 496, w: 1200, h: 96 };

function drawDialogueBox(ctx, state) {
  const box = DIALOGUE_BOX;
  ctx.save();
  ctx.fillStyle = 'rgba(20, 14, 28, 0.94)';
  roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  roundRect(ctx, box.x, box.y, box.w, box.h, 12);
  ctx.stroke();
  // Speaker name tab.
  const name = state.dialogue.speaker;
  ctx.font = 'bold 17px Georgia, serif';
  const nameW = ctx.measureText(name).width + 28;
  ctx.fillStyle = PALETTE.brass;
  roundRect(ctx, box.x + 16, box.y - 14, nameW, 28, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.fillText(name, box.x + 16 + nameW / 2, box.y + 6);
  // Wrapped text.
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '19px Georgia, serif';
  ctx.textAlign = 'left';
  const lines = wrapText(ctx, state.dialogue.text, box.w - 48);
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, box.x + 24, box.y + 34 + i * 24);
  });
  // "Click to continue" hint.
  ctx.fillStyle = '#a89468';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('click to continue ▸', box.x + box.w - 18, box.y + box.h - 12);
  ctx.restore();
}

// ---- Inventory strip ----

function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#241a30';
  ctx.fillRect(0, INVENTORY_TOP, CANVAS_WIDTH, INVENTORY_HEIGHT);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, INVENTORY_TOP, CANVAS_WIDTH, 6);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Lira’s Satchel', 24, INVENTORY_TOP + 42);
  ctx.fillStyle = '#a89468';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('click an object,', 24, INVENTORY_TOP + 62);
  ctx.fillText('then click where to use it', 24, INVENTORY_TOP + 80);
  const slots = inventorySlots(state);
  for (const slot of slots) {
    const selected = state.selectedItem === slot.item.id;
    const hovered = state.hoveredItem === slot.item.id;
    ctx.fillStyle = selected ? '#4a3420' : '#33263f';
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.gold : hovered ? PALETTE.brassLight : '#5a4a6a';
    ctx.lineWidth = selected ? 3 : 2;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.stroke();
    drawInventoryItem(ctx, slot.item, slot.x + 8, slot.y + 4, slot.w - 16, false);
    ctx.fillStyle = PALETTE.parchment;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.name, slot.x + slot.w / 2, slot.y + slot.h + 14);
    ctx.textAlign = 'left';
  }
  // Selected item blurb on the right.
  const selected = slots.find((s) => s.item.id === state.selectedItem);
  if (selected) {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(`Holding: ${selected.item.name}`, 640, INVENTORY_TOP + 42);
    ctx.fillStyle = '#c9b8a0';
    ctx.font = '15px Georgia, serif';
    const lines = wrapText(ctx, selected.item.blurb, 560);
    lines.slice(0, 2).forEach((line, i) => ctx.fillText(line, 640, INVENTORY_TOP + 66 + i * 20));
  } else {
    ctx.fillStyle = '#8a7a9a';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Nothing in hand — click an object to pick it up.', 640, INVENTORY_TOP + 42);
  }
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('H = hint   ·   J = journal   ·   Esc = close', CANVAS_WIDTH - 20, INVENTORY_TOP + INVENTORY_HEIGHT - 14);
  ctx.textAlign = 'left';
}

// ---- Clue Journal overlay ----

function drawJournalOverlay(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 16, 0.72)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const p = { x: 290, y: 92, w: 700, h: 500 };
  ctx.fillStyle = '#f2e3c2';
  roundRect(ctx, p.x, p.y, p.w, p.h, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  roundRect(ctx, p.x, p.y, p.w, p.h, 14);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('📖  Clue Journal', p.x + p.w / 2, p.y + 44);
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillStyle = '#6a5232';
  ctx.fillText('Lira’s notes — eve of the Lantern Festival', p.x + p.w / 2, p.y + 70);
  ctx.textAlign = 'left';
  if (state.clues.length === 0) {
    ctx.fillStyle = '#6a5232';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('No clues yet. Click around the atelier —', p.x + 40, p.y + 140);
    ctx.fillText('the room is full of things worth noticing.', p.x + 40, p.y + 166);
  }
  let y = p.y + 108;
  for (const clue of state.clues) {
    ctx.fillStyle = PALETTE.ink;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(`✦ ${clue.title}`, p.x + 40, y);
    y += 22;
    ctx.fillStyle = '#4a3a28';
    ctx.font = '16px Georgia, serif';
    for (const line of wrapText(ctx, clue.text, p.w - 90)) {
      ctx.fillText(line, p.x + 40, y);
      y += 21;
    }
    ctx.fillStyle = '#8a6a42';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText(clue.when, p.x + 40, y);
    y += 34;
    if (y > p.y + p.h - 60) break;
  }
  ctx.fillStyle = '#6a5232';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Press J or Esc to close', p.x + p.w / 2, p.y + p.h - 18);
  ctx.restore();
}

// ---- Start screen ----
// A left-hand title card, so the right half of the atelier — the Great Clock,
// the moonlit window, the cabinet, and Lira herself — stays visible behind it.

function drawStartScreen(ctx, state) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 16, 0.45)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  const p = { x: 56, y: 96, w: 560, h: 490 };
  ctx.fillStyle = 'rgba(24, 16, 34, 0.96)';
  roundRect(ctx, p.x, p.y, p.w, p.h, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  roundRect(ctx, p.x, p.y, p.w, p.h, 16);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('Lira’s Midnight Atelier', p.x + p.w / 2, p.y + 58);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = 'italic 18px Georgia, serif';
  ctx.fillText('a point-and-click mystery', p.x + p.w / 2, p.y + 88);
  // Divider with a gear.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x + 80, p.y + 110);
  ctx.lineTo(p.x + p.w - 80, p.y + 110);
  ctx.stroke();
  drawMiniGear(ctx, p.x + p.w / 2, p.y + 110, PALETTE.brass, 11);
  // Intro story.
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '17px Georgia, serif';
  let y = p.y + 142;
  for (const line of INTRO_LINES) {
    for (const wrapped of wrapText(ctx, line, p.w - 72)) {
      ctx.fillText(wrapped, p.x + p.w / 2, y);
      y += 23;
    }
    y += 6;
  }
  // The three named systems, advertised up front.
  y += 12;
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('Clue Journal  ·  Lantern Hints  ·  Gear Chain', p.x + p.w / 2, y);
  y += 26;
  ctx.fillStyle = '#c9b8a0';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Four links to forge: oil the clock, unlock the cabinet,', p.x + p.w / 2, y);
  y += 21;
  ctx.fillText('fit the Moon Gear, and wind the Great Clock before dawn.', p.x + p.w / 2, y);
  // Controls.
  y += 32;
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Mouse: click everything  ·  H: lantern hint', p.x + p.w / 2, y);
  y += 20;
  ctx.fillText('J: clue journal  ·  Esc: close', p.x + p.w / 2, y);
  // Begin button.
  const btn = { x: p.x + p.w / 2 - 120, y: p.y + p.h - 66, w: 240, h: 50 };
  const pulse = 0.5 + 0.5 * Math.sin(state.time * 3);
  ctx.fillStyle = `rgba(217, 164, 65, ${0.85 + 0.15 * pulse})`;
  roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 12);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('▶  Begin the night', p.x + p.w / 2, btn.y + 34);
  ctx.restore();
}

// ---- Win screen: dawn breaks ----

function drawWinScreen(ctx, state) {
  ctx.save();
  // Dawn light washing over the room.
  const dawn = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
  dawn.addColorStop(0, 'rgba(255, 179, 71, 0.28)');
  dawn.addColorStop(0.6, 'rgba(255, 214, 130, 0.18)');
  dawn.addColorStop(1, 'rgba(255, 233, 168, 0.10)');
  ctx.fillStyle = dawn;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  // Light rays from the window.
  ctx.fillStyle = 'rgba(255, 230, 150, 0.14)';
  ctx.beginPath();
  ctx.moveTo(1040, 60);
  ctx.lineTo(1240, 720);
  ctx.lineTo(900, 720);
  ctx.closePath();
  ctx.fill();
  const p = { x: 290, y: 130, w: 700, h: 420 };
  ctx.fillStyle = 'rgba(24, 16, 34, 0.96)';
  roundRect(ctx, p.x, p.y, p.w, p.h, 16);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  roundRect(ctx, p.x, p.y, p.w, p.h, 16);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText(`☀  ${WIN_TITLE}`, p.x + p.w / 2, p.y + 76);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '19px Georgia, serif';
  for (const [i, line] of wrapText(ctx, WIN_SUBTITLE, p.w - 110).entries()) {
    ctx.fillText(line, p.x + p.w / 2, p.y + 122 + i * 27);
  }
  // Stats.
  const s = state.winStats ?? { clicks: state.clicks, hintsUsed: state.hintsUsed };
  const statsY = p.y + 216;
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText('— The night, in numbers —', p.x + p.w / 2, statsY);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '18px Georgia, serif';
  ctx.fillText(`Gear Chain: 4 of 4 links forged  ·  Clicks: ${s.clicks}  ·  Lantern hints used: ${s.hintsUsed}`, p.x + p.w / 2, statsY + 34);
  ctx.fillText(`Clues found: ${state.clues.length} of 6`, p.x + p.w / 2, statsY + 64);
  ctx.fillStyle = '#c9b8a0';
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText('“A clock is just a story told in gears — and tonight, you told it well.”', p.x + p.w / 2, statsY + 108);
  ctx.fillText('— Master Anselm', p.x + p.w / 2, statsY + 134);
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '15px Georgia, serif';
  ctx.fillText('Click anywhere to play again', p.x + p.w / 2, p.y + p.h - 22);
  ctx.restore();
}

// ---- helpers ----

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export { drawScene };
