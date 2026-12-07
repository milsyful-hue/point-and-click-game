// config.js — every fixed number and line of text in Lira's Midnight Atelier.
// One place holds the tuning so the rest of the game only reads it.

export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;

export const HUD_HEIGHT = 48;
export const SCENE_BOTTOM = 600;
export const INVENTORY_TOP = 600;
export const INVENTORY_HEIGHT = 120;

export const MAX_HINTS = 3;

// The atelier's palette: midnight blues against warm lantern gold.
export const PALETTE = {
  wallDark: '#2b2038',
  wall: '#3a2b4d',
  wallLight: '#4a3760',
  floorDark: '#241a2e',
  floor: '#33263f',
  wood: '#5a3d28',
  woodDark: '#3f2a1b',
  woodLight: '#7a5236',
  brass: '#d9a441',
  brassLight: '#f2c96b',
  brassDark: '#8a6420',
  gold: '#ffd97a',
  parchment: '#f2e3c2',
  ink: '#2c2118',
  night: '#0d0a14',
  moon: '#f4ead0',
  dawn: '#ffb347',
};

// Hotspots: what can be clicked in the scene, in draw order (later = on top).
// Each has a hit shape (circle or rect), a label, and a first-click clue.
export const HOTSPOTS = [
  {
    id: 'window',
    label: 'Moonlit Window',
    shape: { kind: 'rect', x: 872, y: 62, w: 336, h: 132 },
    clue: 'The moon hangs over the festival square. The lanterns below are dark, waiting for dawn.',
  },
  {
    id: 'portrait',
    label: 'Portrait of Master Anselm',
    shape: { kind: 'rect', x: 96, y: 78, w: 158, h: 190 },
    clue: "Master Anselm's portrait watches the room. 'A clockmaker's apprentice never gives up,' he used to say.",
  },
  {
    id: 'clock',
    label: 'The Great Clock',
    shape: { kind: 'circle', x: 640, y: 205, r: 118 },
    clue: 'The Great Clock stopped at midnight. Its gears are dry as old bones, and the moon gear is missing.',
  },
  {
    id: 'cabinet',
    label: 'The Locked Cabinet',
    shape: { kind: 'rect', x: 1004, y: 214, w: 196, h: 296 },
    clue: "The cabinet is locked. Master Anselm keeps his spare gears inside — the key must be somewhere close.",
  },
  {
    id: 'workbench',
    label: 'The Workbench',
    shape: { kind: 'rect', x: 56, y: 396, w: 348, h: 168 },
    clue: "The workbench smells of oil and brass. Anselm's tools are laid out in perfect rows, as always.",
  },
  {
    id: 'cat',
    label: 'Miso the Cat',
    shape: { kind: 'circle', x: 540, y: 556, r: 52 },
    clue: 'Miso the cat sleeps through everything, even the end of the world. Especially the end of the world.',
  },
];

// Inventory objects. The Moon Gear starts hidden and joins when the cabinet opens.
export const ITEMS = {
  key: {
    id: 'key',
    name: 'Brass Key',
    blurb: 'Warm from Lira’s pocket. It opens something in this room — Anselm cut it himself.',
  },
  oil: {
    id: 'oil',
    name: 'Oil Can',
    blurb: 'Clock oil, thin as water, smelling faintly of lavender. Anselm’s own blend.',
  },
  gear: {
    id: 'gear',
    name: 'Moon Gear',
    blurb: 'A gear etched with a crescent moon — the missing heart of the Great Clock.',
  },
};

// The Gear Chain: the four puzzle links, in order. Each names the item it needs
// (or 'click' for the final wind) and the hotspot it is used on.
export const CHAIN_STEPS = [
  { id: 'oil', short: 'Oil', label: 'Oil the Great Clock', item: 'oil', hotspot: 'clock' },
  { id: 'unlock', short: 'Key', label: 'Unlock the cabinet', item: 'key', hotspot: 'cabinet' },
  { id: 'fit', short: 'Gear', label: 'Fit the Moon Gear', item: 'gear', hotspot: 'clock' },
  { id: 'wind', short: 'Wind', label: 'Wind the clock', item: 'click', hotspot: 'clock' },
];

// What Lira says when she simply looks at a hotspot.
export const LOOK_LINES = {
  clock: 'The Great Clock — stopped at midnight, its hands frozen. The festival lanterns will never light unless it strikes dawn.',
  cabinet: 'The cabinet, locked tight. Anselm keeps his spare gears in there, and the lock is older than I am.',
  workbench: 'Anselm’s workbench. Every tool in its place, every gear oiled — except the one that matters.',
  portrait: 'Master Anselm, who taught me that a clock is just a story told in gears. I miss him something fierce tonight.',
  window: 'The festival square below, dark as a held breath. Hundreds of lanterns, waiting for a dawn that hasn’t come.',
  cat: 'Miso, asleep on the rug, dreaming of mice and warm milk. Some of us have the right idea.',
};

// Witty one-liners for wrong item + hotspot pairings.
export const WRONG_LINES = {
  'key:clock': 'The key doesn’t fit the clock — the clock has no keyhole, only a heart of gears.',
  'oil:cabinet': 'Oiling the lock won’t open it. Though it would squeak beautifully.',
  'gear:cabinet': 'The Moon Gear belongs inside the clock, not inside the cabinet. I think. Probably.',
  'key:workbench': 'The workbench doesn’t need unlocking. It needs me to stop stalling and think.',
  'oil:workbench': 'The workbench is already oiled, polished, and judging me.',
  'gear:workbench': 'I could leave the gear on the workbench. Or I could put it where it belongs — in the clock.',
  'key:portrait': '“Anselm,” I whisper, “if you hid a spare key in that frame, now would be the time.” The portrait says nothing. Rude.',
  'oil:portrait': 'I will not oil Master Anselm’s portrait. Some lines a clockmaker’s apprentice does not cross.',
  'gear:portrait': 'Anselm would laugh if I tried to fit a gear into his portrait. Then he’d make me fit it properly.',
  'key:window': 'The window doesn’t lock from the inside. The night, however, is very much locked out.',
  'oil:window': 'Oiling the window would only make the moon slide off. Bad idea.',
  'gear:window': 'If I throw the Moon Gear out the window, the moon might catch it. The clock would not.',
  'key:cat': 'Miso opens one eye, considers the key, and decides it is not food. Correct.',
  'oil:cat': 'Miso would like the oil can. Miso may not have the oil can.',
  'gear:cat': 'Miso bats at the Moon Gear once, delicately, then loses interest. Cats. The gear stays with me.',
  'oil:clock_done': 'The clock is oiled already — its gears gleam like wet gold.',
  'key:cabinet_done': 'The cabinet stands open, empty of secrets. Well — empty of one secret. The gear is in my satchel now.',
  'gear:clock_done': 'The Moon Gear is already turning inside the clock, humming its little moon song.',
};
export const WRONG_FALLBACK = 'That doesn’t fit here. Think, Lira — what does this place actually need?';

// Success lines for each chain link.
export const CHAIN_LINES = [
  'The oil sinks into the gears like rain into dry earth. Somewhere deep in the clock, something sighs and loosens. One link of the chain, done.',
  'The lock clicks — Anselm’s key, Anselm’s cabinet. And there, wrapped in blue cloth: the Moon Gear, etched with a crescent. It’s been waiting for me.',
  'The Moon Gear slides home with a sound like a held breath let out. The clock shivers. The hands tremble, almost alive.',
  'I turn the winding key — once, twice — and the Great Clock wakes. Its chime rolls out over the sleeping town like sunrise in sound. Dawn is saved!',
];

// Lantern Hints, one per next chain step (plus a closing line once the chain is done).
export const HINT_LINES = [
  'The clock’s gears are dry as old bones. Something in your satchel smells of oil…',
  'The cabinet is locked tight. A brass key would open it — check your satchel.',
  'The clock is missing its moon gear. Anselm kept his spares somewhere locked away.',
  'Everything is in place. Turn the winding key on the clock’s face — and hold your breath.',
  'Dawn is saved. Enjoy the festival, Lira.',
];

// What Master Anselm "says" through his portrait — he remembers what Lira has done.
export const ANSELM_LINES = [
  'Anselm’s voice, in my head as clear as the day he taught me: “Oil first, always. A dry gear is a stubborn gear.”',
  '“Good. The gears can breathe again. Now — what’s locked away that shouldn’t be?” Anselm’s voice, fond and impatient at once.',
  '“You found the moon gear! I knew you would. Now fit it, girl — fit it like you mean it.”',
  '“There it is. The last step is the simplest and the scariest: wind it. Trust your hands, Lira.”',
  '“You did it, apprentice. The town will light its lanterns because of you. I couldn’t be prouder.”',
];

export const INTRO_LINES = [
  'Midnight, on the eve of the Lantern Festival — and the Great Clock has stopped.',
  'If it does not strike dawn, the festival lanterns will never light.',
  'I am Lira, 17, apprentice to clockmaker Master Anselm. The clock is mine to fix. Before dawn.',
];

export const WIN_TITLE = 'Dawn is saved!';
export const WIN_SUBTITLE =
  'The Great Clock strikes six, the lanterns of the festival square flare to life, and the town wakes to gold.';
