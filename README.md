# Anime RPG Reborn

Browser-first single-player anime fantasy RPG built around the map → preparation → tactical battle → rewards → workshop loop.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Verify with `npm test` and `npm run build`.

## Playable chapter slice

- A sequential route map with locked, available and cleared encounters.
- Select three heroines from the five-character roster before a battle.
- Five portrait assets cropped from the heroine reference sheet supplied for this project.
- Turn-based battles with enemy intent previews, target selection, class skills, guarding, healing, marks and damage over time.
- A shared Rage Chili meter that fills from dealing and receiving damage.
- Potions can be used once per heroine turn without consuming the heroine's action.
- Multi-wave encounters, victory/defeat, a 1–3 star result and one-time route rewards.
- A workshop that converts gathered materials into weapons, shields and potions.
- Equipment stats are applied to the battle party. Campaign progress, materials, gear and party selection persist in browser storage.
- Six outfit/subclass choices are listed for each heroine; the current slice stores the selected outfit, while the full unique ability trees and final costume sprites remain in development.

## Reference design

The route map, three-hero party selection, alternating team/enemy turns, target-directed actions, shared Rage Chili, consumables, wave encounters, star rewards and crafting loop are adapted from the broad structure of Angry Birds Epic. Exact balance values and the original game's content are not copied.

## Art

Portrait crops are from the supplied heroine sheet. They are intentionally small first-pass assets; the source sheet remains the master reference for later high-resolution slicing, costume sheets, battle poses and expression atlases.
