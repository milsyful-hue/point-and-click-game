# Lira's Midnight Atelier — a point-and-click mystery (Clue Journal · Lantern Hints · Gear Chain)

[![Point and Click Game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/milsyful-hue/point-and-click-game/rank.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/milsyful-hue/point-and-click-game/reward.svg)](https://make.fun/competitions/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Lira, 17, apprentice to clockmaker Master Anselm, wakes to find the Great
Clock stopped at midnight on the eve of the Lantern Festival. If it does
not strike dawn, the festival lanterns will never light. Explore the
moonlit atelier, question the portrait of her master, and restart the clock
before morning — one gear at a time.

## The twist: the Gear Chain

Four links, one dawn. Oil the stopped clock, unlock the cabinet with the
brass key, fit the Moon Gear you find inside, and wind the clock. Every
link lights up in the HUD as you complete it — and Master Anselm's portrait
remembers what you have done, so his advice changes with your progress.

## Named systems

- **Clue Journal** — every hotspot's first look writes a dated clue into
  Lira's journal (J key or the book button). Six clues in all.
- **Lantern Hints** — stuck? Light the lantern (H key or the lantern
  button) for a contextual hint about the next chain link. Three hints,
  use them wisely.
- **Gear Chain** — the four-link puzzle tracker (Oil → Key → Gear → Wind)
  in the HUD; wrong item-and-hotspot pairings earn a witty Lira one-liner
  instead of progress.

## How to play

Serve `game/` with any static server (`node serve.ts`, then open
http://localhost:8080) and play with mouse and keyboard — no network, no
install. Click hotspots to look and talk, click an inventory object to
pick it up, then click a hotspot to use it on. **H** hints, **J** journal,
**Esc** closes overlays. Miso the cat is, as always, no help at all.

## Layout

- `game/index.html` — the page, canvas and HUD shell
- `game/src/config.js` — tuning numbers, palette, hotspot geometry
- `game/src/state.js` — game state, inventory, chain progress
- `game/src/scene.js` — the painted atelier: clock, cabinet, workbench,
  portrait, window, cat
- `game/src/render.js` — canvas drawing: scene, character, dialogue,
  inventory, HUD
- `game/src/dialogue.js` — dialogue lines, speaker names, wrong-combo
  one-liners
- `game/src/inventory.js` — picking up and using objects
- `game/src/journal.js` — the Clue Journal overlay
- `game/src/hints.js` — the Lantern Hints system
- `game/src/chain.js` — the Gear Chain puzzle logic
- `game/src/audio.js` — WebAudio chimes generated in code
- `game/src/shots.js` — staged screenshot scenes (real play, fixed moves)
- `game/src/main.js` — boot and the game loop
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored make.fun library
- `screenshots/` — 3 real renders: the atelier at midnight, a round in
  progress with dialogue open, and the dawn win screen
