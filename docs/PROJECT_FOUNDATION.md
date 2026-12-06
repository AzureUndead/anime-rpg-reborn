# Project Foundation

## Product
Browser-first, single-player, manual turn-based anime fantasy RPG. Original world and characters; combat/collection loop inspired by Angry Birds Epic.

## Five heroines
- Warrior: muscular blonde human woman; defensive frontline specialist.
- Mage: petite, young purple-haired human woman with glasses; arcane/elemental specialist.
- Healer: mature pink-haired human woman; healing, cleansing and support.
- Rogue: young white-haired human woman; precision, traps and tactical interference.
- Beastwoman: fully anthropomorphic tiger woman; physical damage and destructive attacks.

Four are human; one is a true anthropomorphic tiger with fur, muzzle, paws, tail and tiger anatomy.

## Battle
- Three selected heroines fight an enemy group.
- Player manually chooses each heroine's action and target.
- Each heroine has six subclasses. Class armor selects the subclass and changes the two class abilities.
- Weapon is independent: attack contribution plus passive effect.
- Defensive item is independent: health contribution plus passive effect.
- One shared team Rage meter. Do not invent personal Rage/mana meters. Exact Rage gain and special actions must follow the agreed reference rules when specified.
- No auto-battle, auto-clear, idle combat, mandatory energy or attempt timers.

## Equipment slots
1. Class armor/outfit: subclass and two class abilities.
2. Weapon: attack stat plus passive.
3. Defensive item: health stat plus passive.

Passives are independent of subclass abilities.

## Engineering
- Subclasses need distinct tactical identities and useful cross-hero synergies.
- Combat rules live in a renderer-independent engine and have deterministic tests.
- Stable content IDs; names are display text only.
- JSON data organized by core content and acts.
- Versioned save format and forward-compatible content loading.
- Ordinary enemies use low/moderate detail for animation; heroine art can be highly detailed.
