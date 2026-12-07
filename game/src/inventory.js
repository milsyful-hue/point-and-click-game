// inventory.js — Lira's satchel: the strip at the bottom of the screen.
// It holds the Brass Key and the Oil Can from the start, and the Moon Gear
// joins it when the cabinet opens. Click an object to hold it, click again
// (or click empty floor) to put it away, then click a hotspot to use it.

import { INVENTORY_HEIGHT, INVENTORY_TOP } from './config.js';
import { inventoryItems } from './state.js';

export const SLOT_SIZE = 76;
export const SLOT_GAP = 16;
export const STRIP_X = 24;

// Slot rectangles, laid out left to right in the inventory strip.
export function inventorySlots(state) {
  const items = inventoryItems(state);
  return items.map((item, i) => ({
    item,
    x: STRIP_X + 150 + i * (SLOT_SIZE + SLOT_GAP),
    y: INVENTORY_TOP + 10,
    w: SLOT_SIZE,
    h: SLOT_SIZE,
  }));
}

export function slotAt(state, x, y) {
  for (const slot of inventorySlots(state)) {
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) return slot;
  }
  return null;
}

export function isInInventoryStrip(x, y) {
  return y >= INVENTORY_TOP && y < INVENTORY_TOP + INVENTORY_HEIGHT;
}

// Draw one inventory object (key, oil can, or moon gear) inside a slot.
export function drawInventoryItem(ctx, item, x, y, size, selected) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  ctx.save();
  ctx.translate(cx, cy);
  if (item.id === 'key') drawBrassKey(ctx, size);
  else if (item.id === 'oil') drawOilCan(ctx, size);
  else drawMoonGear(ctx, size);
  ctx.restore();
  if (selected) {
    ctx.save();
    ctx.strokeStyle = '#ffd97a';
    ctx.lineWidth = 4;
    ctx.strokeRect(x - 3, y - 3, size + 6, size + 6);
    ctx.restore();
  }
}

function drawBrassKey(ctx, size) {
  const s = size / 88;
  ctx.save();
  ctx.scale(s, s);
  ctx.strokeStyle = '#d9a441';
  ctx.fillStyle = '#f2c96b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  // Bow (the round handle).
  ctx.beginPath();
  ctx.arc(-14, 0, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-14, 0, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#5a3d28';
  ctx.fill();
  // Shaft and teeth.
  ctx.beginPath();
  ctx.moveTo(-2, 0);
  ctx.lineTo(26, 0);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#d9a441';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(20, 10);
  ctx.moveTo(26, 0);
  ctx.lineTo(26, 12);
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();
}

function drawOilCan(ctx, size) {
  const s = size / 88;
  ctx.save();
  ctx.scale(s, s);
  // Body.
  ctx.fillStyle = '#8a6420';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  roundRect(ctx, -22, -8, 34, 30, 6);
  ctx.fill();
  ctx.stroke();
  // Highlight.
  ctx.fillStyle = '#f2c96b';
  ctx.fillRect(-18, -4, 26, 5);
  // Spout.
  ctx.beginPath();
  ctx.moveTo(10, -2);
  ctx.lineTo(26, -16);
  ctx.lineTo(30, -12);
  ctx.lineTo(14, 4);
  ctx.closePath();
  ctx.fillStyle = '#d9a441';
  ctx.fill();
  ctx.stroke();
  // Handle.
  ctx.beginPath();
  ctx.arc(-26, 8, 10, Math.PI * 0.5, Math.PI * 1.5);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 4;
  ctx.stroke();
  // One drop of oil.
  ctx.fillStyle = '#ffd97a';
  ctx.beginPath();
  ctx.arc(30, -18, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMoonGear(ctx, size) {
  const s = size / 88;
  ctx.save();
  ctx.scale(s, s);
  ctx.fillStyle = '#d9a441';
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 3;
  // Twelve teeth.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.fillRect(14, -4, 10, 8);
    ctx.restore();
  }
  // Ring and hub.
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#5a3d28';
  ctx.fill();
  // Crescent moon etched in the middle.
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath();
  ctx.arc(-2, -1, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.arc(1, -2, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
