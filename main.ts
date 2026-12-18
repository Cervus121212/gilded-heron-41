// LANTERN COURT — Duels of the Velvet Table: the hand-in program
// (Node 22, standard library only). The game is this directory's game/
// folder: one static index.html a desktop browser loads offline, with
// no library and no network request. This program copies game/ and
// screenshots/ beside this file to /output and writes
// /output/dossier.json with the vendored library from the kit.
//
// LANTERN COURT is an original lane-duel card game. You climb nine
// lantern-lit tables in a velvet court, drafting a deck of Ember,
// Tide, Thorn and Star cards, reading each rival's telegraphed intent
// before you commit, and dethroning the Lantern King at table 9.
// Screenshots show, in order: (1) the title screen with five showcase
// cards (costs, suits, attack/health readable); (2) a mid-duel elite
// table — rival hand face-down at top, intent banner, three lanes of
// creatures with status badges (poison, frozen), your six-card hand,
// mana gems, hero health bars and the combat log; (3) the post-duel
// draft — pick 1 of 3 cards plus an elite relic, or skip to stay
// lean; (4) the win screen with run statistics and the final deck.
// A loss screen mirrors it ("DEALT OUT") with the same stats.
//
// Systems, all playable end to end: 40 original cards (24 creatures,
// 16 spells; common/uncommon/rare/epic) as data resolved by one op
// interpreter over deck/hand/discard zones and a 3-lane board;
// keywords Swift, Splash, Aegis, Bulwark, Venom, Siphon, Mend, Rally;
// suit Resonance combos for playing two cards of a suit in a turn;
// mana curve 0-7 growing each turn, challenger draws 2, hand cap 8;
// 9 named rivals with themed decks and readable intent, elite duels,
// a 54-health boss; branching route choices (duel/elite/market/rest/
// event), draft 1-of-3 or skip, a market with card removal and
// upgrades, 12 relics with real hooks, 5 elixirs, 4 choice events,
// card upgrades, seeded runs (same seed = same court), unlockable
// court ranks, a 40-card journal and lifetime stats in localStorage;
// win/lose screens with restart. Controls: mouse click card then
// lane; keys 1-8 pick, Q/W/E lane, Enter end turn, Esc closes.
// All art is code-drawn SVG (creatures, portraits, cards); sound is a
// small WebAudio synth with a mute toggle. Balance was tuned with a
// greedy-bot autotest (?autotest=1&seed=N plays a full run headless):
// across 8 seeds the bot won 5 courts and fell at tables 7-9 in the
// rest. Screenshot staging: ?shot=title|duel|draft|win|loss|shop|map.
//
// Serve locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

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
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
