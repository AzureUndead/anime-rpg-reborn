# Heroine portrait atlas

The game expects the 35 WebP portraits from `esterion-portrait-atlas.zip` in this directory.

Extract the archive directly into `public/art/heroines/` so that files such as `aurelia-base.webp`, `aurelia-knight.webp`, `mira-illusionist.webp`, and `tigress-predator.webp` sit beside the existing legacy portraits.

Atlas layout: 5 rows in this order — Aurelia, Mira, Selena, Lianna, Tigress. Each row has 7 columns: base portrait, then the six subclasses in the same order as the subclass selector in the game.

If a subclass portrait has not been installed yet, the UI falls back to the existing heroine portrait.