# Anime RPG Reborn

Browser-first single-player anime fantasy RPG. TypeScript, Vite, PixiJS (rendering integration planned), Vitest.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Verify with `npm test` and `npm run build`.

## Current playable slice

- Choose any three heroines from the five-character roster.
- Fight a wolf and a forest shaman in a manual, turn-based encounter.
- Each heroine gets one action per round: basic attack or her unique class skill.
- Skills cover protection, burn, healing, marking and heavy melee damage.
- Shared team Rage builds during actions and unlocks each heroine's special Rage action at 100.
- Enemy targets are telegraphed; guard, healing, burn and mark affect the battle.
- Victory, defeat, retreat and replay are implemented.

This is an early gameplay slice. Combat values are temporary tuning, not claims about exact Angry Birds Epic balance. Subclass outfits, equipment progression, campaign map, saves, final art slicing and animation are not implemented yet.

## Art source

The heroine reference sheet supplied during development is intended to be sliced into clean portrait, costume and expression assets. The current interface uses temporary graphic treatments while the slicing and alpha cleanup are completed.
