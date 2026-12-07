// main.ts — the hand-in program for "Lira's Midnight Atelier" (Node 22,
// standard library only). It copies game/ and screenshots/ from beside this
// file into the output directory and writes /output/dossier.json with the
// vendored make.fun library, so the sealed scorer can gate the entry.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, from the kit's gate: the dossier text is capped at
// 160 KiB, at most 4 screenshots of 256 KiB each, game/ at most 993 entries
// and 48 MiB in all, every path under game/ at most 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// A quick pre-flight of the things buildDossier would refuse, so a local
// run prints every problem at once instead of stopping at the first.
const problems = checkEntry(outDir);
if (problems.length > 0) {
  console.error(`main.ts: entry would be refused (${problems.length} problem${problems.length === 1 ? '' : 's'}):`);
  for (const problem of problems) console.error(`  ${problem}`);
}

try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log(`main.ts: wrote ${join(outDir, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}

// Walk game/ and screenshots/ and name anything over the gate's caps:
// too many entries, too many bytes, a path too long, a missing index.html,
// a screenshot that is not a PNG or JPEG or is over 256 KiB.
function checkEntry(root: string): string[] {
  const found: string[] = [];
  const gameDir = join(root, 'game');
  let entries = 0;
  let bytes = 0;
  let sawIndex = false;
  const walk = (dir: string, rel: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const relPath = rel ? `${rel}/${entry.name}` : entry.name;
      entries += 1;
      if (Buffer.byteLength(relPath) > caps.game_path_max_bytes) {
        found.push(`game/${relPath}: path is over ${caps.game_path_max_bytes} bytes`);
      }
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full, relPath);
      else if (entry.isFile()) {
        bytes += lstatSync(full).size;
        if (relPath === 'index.html') sawIndex = true;
      } else {
        found.push(`game/${relPath}: not a plain file or directory`);
      }
    }
  };
  try {
    walk(gameDir, '');
  } catch {
    found.push('game/ is missing or cannot be read');
  }
  if (entries > caps.game_max_files) found.push(`game/ has ${entries} entries (max ${caps.game_max_files})`);
  if (bytes > caps.game_max_bytes) found.push(`game/ is ${bytes} bytes (max ${caps.game_max_bytes})`);
  if (!sawIndex) found.push('game/index.html is missing');

  const shotsDir = join(root, 'screenshots');
  try {
    const shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('screenshots/ holds no image');
    if (shots.length > (caps.screenshots?.max ?? 4)) found.push(`screenshots/ has ${shots.length} files (max 4)`);
    for (const name of shots) {
      const size = lstatSync(join(shotsDir, name)).size;
      if (size > (caps.screenshots?.max_bytes ?? 262144)) {
        found.push(`screenshots/${name} is ${size} bytes (max 262144)`);
      }
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) {
        found.push(`screenshots/${name}: bad screenshot name`);
      }
    }
  } catch {
    found.push('screenshots/ is missing or cannot be read');
  }
  return found;
}
