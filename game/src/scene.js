// scene.js — the painted atelier: every brushstroke of the one 2D scene.
// All art is drawn in canvas code here: wooden walls, the stopped Great Clock,
// the locked cabinet, the workbench, Anselm's portrait, the moonlit window,
// Miso the cat asleep on the rug, and Lira herself, lantern in hand.
// drawScene(ctx, state) paints the room; drawLira paints the heroine.

import { CANVAS_HEIGHT, CANVAS_WIDTH, HUD_HEIGHT, PALETTE, SCENE_BOTTOM } from './config.js';

export function drawScene(ctx, state) {
  const t = state.shot ? state.shotTime : state.time;
  const dawn = state.phase === 'win';
  drawWall(ctx, dawn);
  drawFloor(ctx, dawn);
  drawWindow(ctx, t, dawn);
  drawPortrait(ctx, state, dawn);
  drawGreatClock(ctx, state, t, dawn);
  drawCabinet(ctx, state, dawn);
  drawWorkbench(ctx, dawn);
  drawRugAndCat(ctx, t, dawn);
  drawLira(ctx, t, dawn);
  drawLanternGlow(ctx, t, dawn);
  drawDustMotes(ctx, t);
}

function drawWall(ctx, dawn) {
  const g = ctx.createLinearGradient(0, HUD_HEIGHT, 0, SCENE_BOTTOM);
  g.addColorStop(0, dawn ? '#5a3d52' : PALETTE.wall);
  g.addColorStop(1, dawn ? '#7a5236' : PALETTE.wallDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, HUD_HEIGHT, CANVAS_WIDTH, SCENE_BOTTOM - HUD_HEIGHT);
  // Wooden planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = HUD_HEIGHT + 58; y < SCENE_BOTTOM; y += 58) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_WIDTH, y);
    ctx.stroke();
  }
  // Wainscot rail.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 348, CANVAS_WIDTH, 10);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(0, 348, CANVAS_WIDTH, 3);
}

function drawFloor(ctx, dawn) {
  const g = ctx.createLinearGradient(0, SCENE_BOTTOM - 40, 0, CANVAS_HEIGHT);
  g.addColorStop(0, dawn ? '#6b4a35' : PALETTE.floor);
  g.addColorStop(1, dawn ? '#8a6242' : PALETTE.floorDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, SCENE_BOTTOM - 40, CANVAS_WIDTH, CANVAS_HEIGHT - SCENE_BOTTOM + 40);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 40; x < CANVAS_WIDTH; x += 130) {
    ctx.beginPath();
    ctx.moveTo(x, SCENE_BOTTOM - 40);
    ctx.lineTo(x - 24, CANVAS_HEIGHT);
    ctx.stroke();
  }
}

function drawWindow(ctx, t, dawn) {
  const x = 872;
  const y = 62;
  const w = 336;
  const h = 132;
  // Frame.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 8, y - 8, w + 16, h + 16);
  // Sky.
  const sky = ctx.createLinearGradient(x, y, x, y + h);
  if (dawn) {
    sky.addColorStop(0, '#ff9d5c');
    sky.addColorStop(0.55, '#ffc46b');
    sky.addColorStop(1, '#ffe9a8');
  } else {
    sky.addColorStop(0, '#0e1030');
    sky.addColorStop(1, '#2c2a55');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  if (dawn) {
    // Rising sun.
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(x + 240, y + h - 18, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 220, 130, 0.5)';
    ctx.beginPath();
    ctx.arc(x + 240, y + h - 18, 40, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Stars.
    ctx.fillStyle = '#fff8d6';
    const stars = [
      [30, 22, 2], [80, 44, 1.5], [130, 18, 2], [190, 52, 1.5], [250, 26, 2],
      [300, 60, 1.5], [55, 78, 1.5], [160, 88, 2], [215, 96, 1.5], [285, 100, 2],
    ];
    for (const [sx, sy, r] of stars) {
      ctx.beginPath();
      ctx.arc(x + sx, y + sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // The moon.
    ctx.fillStyle = PALETTE.moon;
    ctx.beginPath();
    ctx.arc(x + 268, y + 58, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(200, 190, 160, 0.5)';
    ctx.beginPath();
    ctx.arc(x + 258, y + 48, 7, 0, Math.PI * 2);
    ctx.arc(x + 278, y + 66, 5, 0, Math.PI * 2);
    ctx.fill();
    // Distant rooftops and the dark festival square.
    ctx.fillStyle = '#14102a';
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 104);
    ctx.lineTo(x + 60, y + 104);
    ctx.lineTo(x + 84, y + 88);
    ctx.lineTo(x + 120, y + 104);
    ctx.lineTo(x + 200, y + 104);
    ctx.lineTo(x + 224, y + 90);
    ctx.lineTo(x + 260, y + 104);
    ctx.lineTo(x + w, y + 104);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
    ctx.fill();
  }
  // Mullions.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + w / 2 - 4, y, 8, h);
  ctx.fillRect(x, y + h / 2 - 4, w, 8);
  // Sill.
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(x - 12, y + h + 8, w + 24, 8);
  // A small potted plant on the sill.
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(x + 18, y + h - 22, 26, 22);
  ctx.strokeStyle = '#4a7a3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 31, y + h - 22);
  ctx.quadraticCurveTo(x + 20, y + h - 44, x + 14, y + h - 52);
  ctx.moveTo(x + 31, y + h - 22);
  ctx.quadraticCurveTo(x + 36, y + h - 48, x + 46, y + h - 54);
  ctx.stroke();
}

function drawPortrait(ctx, state, dawn) {
  const x = 96;
  const y = 78;
  const w = 158;
  const h = 190;
  // Gilded frame.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x - 10, y - 10, w + 20, h + 20);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
  ctx.fillStyle = dawn ? '#8a6a4a' : '#241a30';
  ctx.fillRect(x, y, w, h);
  // Anselm: silver hair, kind eyes, high collar, brass clockmaker's loupe.
  ctx.fillStyle = '#3a2b4d';
  ctx.fillRect(x, y + 128, w, h - 128);
  // Shoulders / coat.
  ctx.fillStyle = '#4a2f5e';
  ctx.beginPath();
  ctx.moveTo(x + 20, y + h);
  ctx.quadraticCurveTo(x + 30, y + 140, x + 79, y + 132);
  ctx.quadraticCurveTo(x + 128, y + 140, x + 138, y + h);
  ctx.closePath();
  ctx.fill();
  // White collar.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x + 62, y + 136);
  ctx.lineTo(x + 79, y + 152);
  ctx.lineTo(x + 96, y + 136);
  ctx.lineTo(x + 79, y + 128);
  ctx.closePath();
  ctx.fill();
  // Head.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.ellipse(x + 79, y + 88, 34, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  // Silver hair and beard.
  ctx.fillStyle = '#d8d2c4';
  ctx.beginPath();
  ctx.ellipse(x + 79, y + 58, 36, 20, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 79, y + 128, 26, 16, 0, 0, Math.PI);
  ctx.fill();
  // Eyes that remember.
  ctx.fillStyle = '#241a30';
  ctx.beginPath();
  ctx.arc(x + 66, y + 86, 3.5, 0, Math.PI * 2);
  ctx.arc(x + 92, y + 86, 3.5, 0, Math.PI * 2);
  ctx.fill();
  // Brass loupe on a cord.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 108, y + 158, 10, 0, Math.PI * 2);
  ctx.stroke();
  // Name plate.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x + 34, y + h + 12, 90, 18);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = '11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('M. ANSELM', x + 79, y + h + 25);
  ctx.textAlign = 'left';
}

function drawGreatClock(ctx, state, t, dawn) {
  const cx = 640;
  const cy = 205;
  const r = 118;
  // Wooden case and brass rim.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
  ctx.fill();
  // Face.
  const face = ctx.createRadialGradient(cx - 30, cy - 40, 10, cx, cy, r);
  face.addColorStop(0, '#fdf6dd');
  face.addColorStop(1, '#e8d9ae');
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Roman numerals.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(numerals[i], cx + Math.cos(a) * (r - 26), cy + Math.sin(a) * (r - 26));
  }
  ctx.textBaseline = 'alphabetic';
  // Tick marks.
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
    ctx.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
    ctx.stroke();
  }
  // The missing Moon Gear's empty socket, or the fitted gear.
  ctx.fillStyle = '#c9b586';
  ctx.beginPath();
  ctx.arc(cx, cy + 52, 16, 0, Math.PI * 2);
  ctx.fill();
  if (state.chainDone >= 3) {
    ctx.save();
    ctx.translate(cx, cy + 52);
    ctx.rotate(t * 0.4);
    ctx.fillStyle = PALETTE.brass;
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(12, -3, 8, 6);
    }
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    ctx.strokeStyle = '#8a7a55';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy + 52, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // Hands: stopped at midnight until the clock is wound, then six o'clock.
  const wound = state.chainDone >= 4;
  const hourAngle = wound ? Math.PI / 2 : -Math.PI / 2; // 6:00 vs 12:00
  const minuteAngle = -Math.PI / 2; // always 12
  const sway = wound ? Math.sin(t * 6) * 0.02 : 0;
  drawHand(ctx, cx, cy, hourAngle + sway, 52, 7);
  drawHand(ctx, cx, cy, minuteAngle + sway, 82, 5);
  // Centre pin and winding key.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fill();
  // Winding key below the face — it glows when it is time to wind.
  const kx = cx;
  const ky = cy + r + 34;
  const pulse = wound ? 0 : 0.5 + 0.5 * Math.sin(t * 3);
  if (state.chainDone === 3) {
    ctx.save();
    ctx.globalAlpha = 0.35 + 0.4 * pulse;
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(kx, ky, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(kx, ky - 14);
  ctx.lineTo(kx, ky + 14);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(kx, ky - 16, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.arc(kx, ky - 16, 4, 0, Math.PI * 2);
  ctx.fill();
  // Pendulum case below.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(cx - 46, cy + r + 52, 92, 96);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(cx - 46, cy + r + 52, 92, 8);
  ctx.fillStyle = '#241a30';
  ctx.fillRect(cx - 34, cy + r + 66, 68, 76);
  // Pendulum rod and bob, swinging only once wound.
  const swing = wound ? Math.sin(t * 2.2) * 0.35 : 0;
  ctx.save();
  ctx.translate(cx, cy + r + 70);
  ctx.rotate(swing);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 56);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(0, 62, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.textAlign = 'left';
}

function drawHand(ctx, cx, cy, angle, len, width) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle + Math.PI / 2);
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.moveTo(-width / 2, 8);
  ctx.lineTo(-width / 2, -len);
  ctx.lineTo(0, -len - 8);
  ctx.lineTo(width / 2, -len);
  ctx.lineTo(width / 2, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCabinet(ctx, state, dawn) {
  const x = 1004;
  const y = 214;
  const w = 196;
  const h = 296;
  const open = state.chainDone >= 2;
  // Body.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x, y, w, 10);
  ctx.fillRect(x, y + h - 10, w, 10);
  // Shelves with jars and gear boxes.
  ctx.fillStyle = '#2c1e14';
  ctx.fillRect(x + 14, y + 16, w - 28, h - 32);
  const shelfYs = [y + 84, y + 164, y + 244];
  ctx.fillStyle = PALETTE.woodLight;
  for (const sy of shelfYs) ctx.fillRect(x + 14, sy, w - 28, 6);
  // Jars of spare parts.
  const jarColors = ['#7a9a5a', '#9a7a4a', '#5a7a9a'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = jarColors[i];
    ctx.beginPath();
    ctx.ellipse(x + 44 + i * 52, y + 62, 16, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(x + 34 + i * 52, y + 48, 5, 18);
  }
  // Small gears on the middle shelf.
  ctx.fillStyle = PALETTE.brass;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 48 + i * 54, y + 140, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.woodDark;
    ctx.beginPath();
    ctx.arc(x + 48 + i * 54, y + 140, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.brass;
  }
  // Books on the bottom shelf.
  const bookColors = ['#7a2e2e', '#2e5a7a', '#5a7a2e'];
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = bookColors[i];
    ctx.fillRect(x + 36 + i * 46, y + 196, 38, 48);
    ctx.fillStyle = PALETTE.gold;
    ctx.fillRect(x + 36 + i * 46, y + 212, 38, 3);
  }
  // The Moon Gear's empty blue cloth (or its ghost, once taken).
  if (open) {
    ctx.fillStyle = '#3a4a7a';
    ctx.beginPath();
    ctx.moveTo(x + 60, y + 236);
    ctx.lineTo(x + 130, y + 236);
    ctx.lineTo(x + 148, y + 244);
    ctx.lineTo(x + 44, y + 244);
    ctx.closePath();
    ctx.fill();
  }
  // Doors.
  if (!open) {
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(x + 6, y + 6, w / 2 - 8, h - 12);
    ctx.fillRect(x + w / 2 + 2, y + 6, w / 2 - 8, h - 12);
    ctx.strokeStyle = PALETTE.woodDark;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 12, y + 12, w / 2 - 20, h - 24);
    ctx.strokeRect(x + w / 2 + 8, y + 12, w / 2 - 20, h - 24);
    // Brass lock.
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(x + w / 2 - 16, y + h / 2 - 12, 32, 26);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2 + 2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + w / 2 - 2, y + h / 2 + 2, 4, 8);
  } else {
    // Doors swung open.
    ctx.fillStyle = PALETTE.woodLight;
    ctx.fillRect(x - 26, y + 6, 26, h - 12);
    ctx.fillRect(x + w, y + 6, 26, h - 12);
  }
}

function drawWorkbench(ctx, dawn) {
  const x = 56;
  const y = 396;
  const w = 348;
  // Legs and top.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 12, y + 66, 16, 100);
  ctx.fillRect(x + w - 28, y + 66, 16, 100);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x, y + 52, w, 20);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(x, y + 52, w, 6);
  // Tools laid out in perfect rows.
  // Screwdrivers.
  for (let i = 0; i < 3; i++) {
    const tx = x + 40 + i * 44;
    ctx.fillStyle = ['#7a2e2e', '#2e5a7a', '#5a7a2e'][i];
    ctx.fillRect(tx, y + 30, 10, 22);
    ctx.fillStyle = '#c9c2b2';
    ctx.fillRect(tx + 2, y + 12, 6, 18);
  }
  // A brass hammer.
  ctx.fillStyle = '#6a4a2a';
  ctx.fillRect(x + 190, y + 22, 8, 30);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 178, y + 14, 32, 12);
  // A loupe and a coil of wire.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + 250, y + 34, 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 260, y + 44);
  ctx.lineTo(x + 272, y + 52);
  ctx.stroke();
  ctx.strokeStyle = '#b08a4a';
  ctx.beginPath();
  ctx.arc(x + 310, y + 36, 14, 0, Math.PI * 2);
  ctx.stroke();
  // An open gear box.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 24, y + 88, 90, 40);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 50, y + 108, 10, 0, Math.PI * 2);
  ctx.arc(x + 82, y + 108, 8, 0, Math.PI * 2);
  ctx.fill();
  // A candle in a brass holder, flame flickering.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x + 300, y + 96, 22, 6);
  ctx.fillStyle = '#f2e3c2';
  ctx.fillRect(x + 306, y + 66, 10, 30);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath();
  ctx.ellipse(x + 311, y + 58, 4, 8, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawRugAndCat(ctx, t, dawn) {
  // Oval rug.
  ctx.fillStyle = '#6a2e3a';
  ctx.beginPath();
  ctx.ellipse(540, 566, 170, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(540, 566, 150, 23, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,217,122,0.5)';
  ctx.beginPath();
  ctx.ellipse(540, 566, 110, 15, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Miso the cat, asleep, breathing slowly.
  const breathe = 1 + 0.03 * Math.sin(t * 1.4);
  ctx.save();
  ctx.translate(540, 556);
  ctx.scale(breathe, 1);
  ctx.fillStyle = '#d88a3a';
  // Body, curled.
  ctx.beginPath();
  ctx.ellipse(0, 0, 46, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head tucked in.
  ctx.beginPath();
  ctx.arc(34, -6, 16, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(24, -18);
  ctx.lineTo(28, -32);
  ctx.lineTo(34, -19);
  ctx.closePath();
  ctx.moveTo(38, -20);
  ctx.lineTo(44, -32);
  ctx.lineTo(48, -18);
  ctx.closePath();
  ctx.fill();
  // Tail wrapped around.
  ctx.strokeStyle = '#d88a3a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-6, 4, 26, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // Stripes.
  ctx.strokeStyle = '#a8641e';
  ctx.lineWidth = 3;
  for (const sx of [-24, -8, 8]) {
    ctx.beginPath();
    ctx.moveTo(sx, -18);
    ctx.lineTo(sx, 6);
    ctx.stroke();
  }
  // Closed eye.
  ctx.strokeStyle = '#5a3d28';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(36, -8, 4, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.restore();
  // A soft "Z" floating up.
  ctx.fillStyle = 'rgba(242,227,194,0.7)';
  ctx.font = 'bold 16px Georgia, serif';
  const zBob = Math.sin(t * 1.4) * 3;
  ctx.fillText('z', 592, 522 + zBob);
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('z', 604, 508 - zBob);
}

function drawLira(ctx, t, dawn) {
  const x = 838;
  const y = 330; // top of her head
  const bob = Math.sin(t * 1.8) * 2;
  ctx.save();
  ctx.translate(x, y + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 226 - bob, 44, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Dress: deep teal, apron cream.
  ctx.fillStyle = '#1e6a6a';
  ctx.beginPath();
  ctx.moveTo(-26, 96);
  ctx.lineTo(26, 96);
  ctx.lineTo(40, 210);
  ctx.lineTo(-40, 210);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath();
  ctx.moveTo(-16, 100);
  ctx.lineTo(16, 100);
  ctx.lineTo(24, 196);
  ctx.lineTo(-24, 196);
  ctx.closePath();
  ctx.fill();
  // Bodice and collar.
  ctx.fillStyle = '#155050';
  ctx.fillRect(-22, 62, 44, 40);
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath();
  ctx.moveTo(-14, 62);
  ctx.lineTo(0, 74);
  ctx.lineTo(14, 62);
  ctx.closePath();
  ctx.fill();
  // Arms: one holds the lantern out.
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-20, 70);
  ctx.quadraticCurveTo(-34, 96, -30, 118);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, 70);
  ctx.quadraticCurveTo(44, 84, 52, 66);
  ctx.stroke();
  // Lantern in her raised hand.
  ctx.save();
  ctx.translate(54, 52);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(-9, -16, 18, 26);
  ctx.fillStyle = 'rgba(255, 200, 100, 0.9)';
  ctx.fillRect(-6, -12, 12, 18);
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(-11, -19, 22, 4);
  ctx.fillRect(-11, 10, 22, 4);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -19, 6, Math.PI, 0);
  ctx.stroke();
  ctx.restore();
  // Head.
  ctx.fillStyle = '#f2c09a';
  ctx.beginPath();
  ctx.arc(0, 34, 24, 0, Math.PI * 2);
  ctx.fill();
  // Hair: dark auburn, tied back with a brass gear pin.
  ctx.fillStyle = '#5a2e1e';
  ctx.beginPath();
  ctx.arc(0, 28, 26, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-24, 30);
  ctx.quadraticCurveTo(-30, 66, -18, 92);
  ctx.lineTo(-10, 92);
  ctx.quadraticCurveTo(-16, 60, -12, 34);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(24, 30);
  ctx.quadraticCurveTo(30, 66, 18, 92);
  ctx.lineTo(10, 92);
  ctx.quadraticCurveTo(16, 60, 12, 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(20, 18, 5, 0, Math.PI * 2);
  ctx.fill();
  // Face: eyes, brows, small smile.
  ctx.fillStyle = '#241a30';
  ctx.beginPath();
  ctx.arc(-9, 34, 2.5, 0, Math.PI * 2);
  ctx.arc(9, 34, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#5a2e1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-13, 26);
  ctx.lineTo(-5, 25);
  ctx.moveTo(5, 25);
  ctx.lineTo(13, 26);
  ctx.stroke();
  ctx.strokeStyle = '#a8542e';
  ctx.beginPath();
  ctx.arc(0, 42, 5, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  // Boots peeking under the dress.
  ctx.fillStyle = '#3f2a1b';
  ctx.fillRect(-18, 206, 14, 12);
  ctx.fillRect(4, 206, 14, 12);
  ctx.restore();
}

function drawLanternGlow(ctx, t, dawn) {
  // Warm light pooling from Lira's lantern and the hanging lamps.
  const flicker = 0.85 + 0.1 * Math.sin(t * 5) + 0.05 * Math.sin(t * 11);
  const glow = ctx.createRadialGradient(892, 380, 10, 892, 380, 260);
  glow.addColorStop(0, `rgba(255, 200, 100, ${0.22 * flicker})`);
  glow.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(600, 120, 580, 480);
  // Hanging lamps from the ceiling beam.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, HUD_HEIGHT, CANVAS_WIDTH, 8);
  for (const lx of [300, 1080]) {
    ctx.strokeStyle = '#1a1426';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lx, HUD_HEIGHT + 8);
    ctx.lineTo(lx, 108);
    ctx.stroke();
    ctx.fillStyle = '#2c2118';
    ctx.fillRect(lx - 12, 108, 24, 30);
    ctx.fillStyle = 'rgba(255, 200, 100, 0.85)';
    ctx.fillRect(lx - 8, 113, 16, 20);
    const lg = ctx.createRadialGradient(lx, 124, 4, lx, 124, 90);
    lg.addColorStop(0, `rgba(255, 200, 100, ${0.25 * flicker})`);
    lg.addColorStop(1, 'rgba(255, 200, 100, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, 124, 90, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDustMotes(ctx, t) {
  ctx.fillStyle = 'rgba(255, 230, 170, 0.35)';
  const motes = [
    [0.21, 0.33], [0.35, 0.55], [0.47, 0.28], [0.58, 0.62], [0.66, 0.4],
    [0.74, 0.58], [0.82, 0.3], [0.9, 0.5],
  ];
  for (const [fx, fy] of motes) {
    const mx = fx * CANVAS_WIDTH + Math.sin(t * 0.4 + fx * 20) * 8;
    const my = fy * SCENE_BOTTOM + Math.cos(t * 0.3 + fy * 30) * 6;
    ctx.beginPath();
    ctx.arc(mx, my, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}
