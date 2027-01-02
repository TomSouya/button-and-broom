// Button & Broom, a best-curling-game entry (Node 22, standard library only).
// The game is this directory's game/ folder: one self-contained index.html a
// desktop browser loads offline, no network request. This program hands it in:
// it copies game/ and screenshots/ beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library.
//
// The match: you are Red against a Blue AI over 4 ends, 6 stones each, with
// hammer, guards, draws, takeouts and a one-stone shootout on a tie. Aim with
// mouse or arrow keys, set weight and curl (Q/E), throw with Space, then hold
// Shift to sweep — two sweepers scrub ahead of the stone, friction drops, the
// stone runs farther and straighter and leaves a polished brush trail on the
// ice. Stones curl harder as they slow, collide elastically with clacks and
// squash, knock rivals out of the house, and are removed past the back line.
// The AI reads the house: it draws to the button, guards its shot stone, and
// calls takeouts when you sit shot, with human-like error. A broadcast
// scorebug shows end, hammer, stone pips and the end-by-end grid, a HOUSE CAM
// inset enlarges the rings, and a measure line calls the shot stone's
// distance to the button; synthesized WebAudio covers slide, clack, sweep
// scrub and the win jingle.
//
// Screenshots of real play (title, sweeping a draw home, aiming a takeout at a
// crowded house, end summary) are in screenshots/.
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Preflight: the whole match lives in one page, so refuse early with a plain
// message if the sheet, the house or the sweep system is missing — a truncated
// edit should fail here, not in front of the judge.
const pagePath = join(here, 'game', 'index.html');
if (!existsSync(pagePath)) {
  throw new Error(`Button & Broom cannot start: ${pagePath} is missing, there is no ice.`);
}
const pageText = readFileSync(pagePath, 'utf8');
const markers = [
  'Button & Broom', 'HOUSE', 'HACK', 'HOG LINE', 'brush trail',
  'aiThrow', 'takeout', 'guard', 'hammer', 'shootout', 'endScore',
  'SWEEP! SWEEP!', 'scorebug', 'stepPhysics', 'curl', 'settling',
  'HOUSE CAM', 'GUARD ZONE', 'drawHouseCam', 'drawShotMeasure', 'COUNTING:', 'scoreTableHTML',
];
for (const marker of markers) {
  if (!pageText.includes(marker)) {
    throw new Error(`Button & Broom cannot start: game/index.html is missing "${marker}", the match is incomplete.`);
  }
}
const pageBytes = statSync(pagePath).size;
console.error(`Button & Broom page: ${(pageBytes / 1024).toFixed(0)} KiB (cap ${(INDEX_HTML_MAX_BYTES / 1024).toFixed(0)} KiB).`);
if (pageBytes > INDEX_HTML_MAX_BYTES) {
  throw new Error(`Button & Broom cannot start: page is ${pageBytes} bytes, over the ${INDEX_HTML_MAX_BYTES}-byte cap.`);
}
// Screenshots are what the judge compares: title, sweeping, takeout aim and
// the end summary. Warn loudly below four, refuse any over the size cap.
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => n.endsWith('.png'))
  : [];
for (const name of shots) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  if (bytes > 262144) throw new Error(`Button & Broom cannot start: screenshots/${name} is ${bytes} bytes, over the 262144-byte cap.`);
}
console.error(shots.length < 4
  ? `Button & Broom warning: screenshots/ holds ${shots.length} PNG(s); title, sweep, house and summary shots are expected.`
  : `Button & Broom ready: sheet found, ${shots.length} screenshot(s) will be handed in.`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.error('Button & Broom dossier written.');
} catch (err) {
  if (err instanceof DossierError) console.error(`main.ts: no dossier.json written: ${err.message}`);
  else throw err;
  process.exitCode = 1;
}
