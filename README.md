# gilded-heron-41

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Cervus121212/gilded-heron-41/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Cervus121212/gilded-heron-41/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**LANTERN COURT — Duels of the Velvet Table.** An original lane-duel card
game in the browser. Nine lantern-lit tables, a deck you draft card by
card, and rivals whose next move is written above their heads — if you
dare to read it. Dethrone the Lantern King, or be dealt out of the court.

![A mid-duel elite table](screenshots/2-duel.jpg)

## How to play

- **Route** — at each of 9 tables choose: ⚔ duel, ♛ elite (drops a relic),
  🛒 Lantern Market (buy / remove / upgrade), 🛋 Velvet Alcove (heal or
  sharpen), 🎭 a strange event, and finally 👑 the Lantern King.
- **Duels** — 3 lanes. Click a card, then a lane (or keys `1`–`8` +
  `Q`/`W`/`E`, `Enter` ends the turn). Your creatures strike the creature
  opposite them, or the rival hero. The red **intent banner** tells you
  exactly what the rival plans before you commit.
- **Suits & Resonance** — ◆ Ember, ● Tide, ▲ Thorn, ★ Star. The second
  card of a suit you play in a turn triggers its Resonance (damage, heal,
  shield, or draw-and-discard).
- **Keywords** — Swift, Splash, Aegis, Bulwark, Venom, Siphon, Mend, Rally.

## What's inside

- 40 original cards (24 creatures, 16 spells; 4 rarities) as data,
  resolved by one op interpreter over deck / hand / discard zones.
- 9 named rivals with themed decks and telegraphed intent, elite duels,
  a 54-health boss; branching route, draft 1-of-3 or skip, market with
  card removal, 12 relics, 5 elixirs, 4 choice events, card upgrades.
- Seeded runs (same seed = same court), unlockable court ranks, a
  40-card journal and lifetime stats, win/lose screens with run stats.
- Everything drawn in code as SVG — creatures, portraits, cards. No
  images, no external fonts, no network requests. WebAudio synth sound.
- Balance tuned with a greedy-bot autotest (`?autotest=1&seed=N` plays a
  full run headless): 5 of 8 seeds crowned, the rest fell at tables 7–9.
- Screenshot staging: `?shot=title|duel|draft|win|loss|shop|map&seed=N`.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=hb8k835f&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
