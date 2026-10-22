# 🛡️ Kingdom Guard

A compact, self-contained **tower-defense** game — pure HTML5 Canvas + JavaScript, no engine, no dependencies. Built to run offline on the web and as an Android / iOS app (Capacitor 8).

**Play:** _(web build — see repo homepage)_

![Kingdom Guard](docs/screenshot.png)

## Features
- 5 themed maps (Green Meadow · Sun Dunes · Frost Peak · Murk Bog · Ash Crater), unlocked in order with 1–3 star ratings
- 5 tower types (Cannon · Archer · Frost · Poison · Tesla), 4 upgrade levels each
- 6 enemy types (Slime · Runner · Tank · Shield · Flyer · Boss) across 12 escalating waves per map
- Gold economy, tower sell/upgrade, 2× speed, win/lose
- Global leaderboard by nickname (no login) — tiny FastAPI + SQLite service in `server/`
- Touch-first, portrait, safe-area aware
- **All art is original, AI-generated (copyright-free).**

## Run locally
```bash
cd www && python3 -m http.server 8123   # open http://localhost:8123
```

## Test
```bash
npm install && npm test      # node --test: wave generator, economy, scoring rules (www/logic.js)
```

## Build Android / iOS (Capacitor)
The `www/` folder is the whole game. `npx cap sync` copies it into `android/` and `ios/` for offline play; then open the native project (`npx cap open android` / `npx cap open ios`) to build.

## License
Code: MIT. Art: original generated assets, free to use.
