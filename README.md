# Anime RPG Reborn

Browser-first single-player anime fantasy turn-based RPG.

## Run locally
```bash
npm install
npm run dev
npm test
npm run build
```

## Current milestone
A playable combat-sandbox foundation using TypeScript, PixiJS, Vite and Vitest.

## Design rules
- Five permanent heroines; choose three for combat.
- Six equipment-defined subclasses per heroine.
- Three independent equipment slots: class armor defines subclass and two class abilities; weapon provides attack and a passive; defensive item provides health and a passive.
- One shared team Rage meter, following the agreed Angry Birds Epic-style rules.
- Manual turn-based combat; no auto-battle.
- Engine logic is independent from rendering and covered by deterministic tests.
- Heroines may be highly detailed; ordinary enemies must be animation-friendly and restrained.
- Campaign and game content are data-driven and organized by acts.

See `docs/PROJECT_FOUNDATION.md` and `docs/CONTENT_PIPELINE.md`.
