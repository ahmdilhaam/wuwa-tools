# Business Logic

Domain: Wuthering Waves damage math and build advice. Labels: VERIFIED = confirmed in code/data in this repo; NEEDS_CONFIRMATION = game-mechanic claims taken from the author's reference notes that code cannot prove.

## 1. Damage formula (VERIFIED: `src/lib/calc/damage.ts`, tests in `damage.test.ts`)

```
Base      = ATK * MV/100 + FlatDMG                      (ATK = scaling stat: ATK, HP or DEF)
BonusPool = 1 + Element + Type + General + CombatTriggered   (additive inside)
Amplify   = 1 + amplify
Special   = 1 + special
EnemyDEF  = 792 + 8 * enemyLevel
ModDEF    = EnemyDEF * (1 - defReduction) * (1 - defIgnore)   (reduction first, then ignore)
DEF%      = (800 + 8*attackerLevel) / (ModDEF + 800 + 8*attackerLevel)
EffRES    = baseRES - resShred
RESf      = EffRES < 0 ? 1 - EffRES/2 : EffRES < 0.8 ? 1 - EffRES : 1/(1 + 5*EffRES)
Crit      = critDmg (total multiplier, 2.8 = 280%); non-crit = 1
Avg       = 1 + clamp(critRate,0,1) * (critDmg - 1)
Damage    = Base * BonusPool * Amplify * Special * DEF% * RESf * {Crit | 1 | Avg}
```

Edge cases: non-finite outputs become 0 (`safe`); crit rate clamped to [0,1] only for the average; empty/invalid inputs count as 0 (`num()` in `build.ts`). Attacker level and enemy level are free numbers (no clamp).

## 2. Unit handling (VERIFIED)

`BuildState` holds percent values (72 = 72%); `toDamageInput()` divides by 100. `critDmgPct` 280 means x2.8. `mvPct` stays in percent (1212.75) and is divided by 100 inside `baseDamage`. Default build: level 90/90, ATK 2400, CR 72, CD 280, MV 1212.75, element bonus 30, Spectro, skill type, enemy `mourning-aix`.

## 3. Enemies (VERIFIED: `calc/enemies.ts`, `data/game/monsters.json`)

- 159 presets (monsters with resistance data), classes standard/elite/overlord/calamity.
- RES values in data per element are only 0.1 or 0.4 (own element). Physical is stored but cannot be an attacker element.
- Preset id = name slug; duplicate names get `-<id>` suffix. Default `mourning-aix`; fallback first preset, then `custom`.
- `custom` enemy: user-entered RES (`customResPct`, default 10).

## 4. Skill picker (VERIFIED: `calc/skills.ts`, `BuildInputs.svelte`)

- A hit counts as damage when `kind === 'Damage'` and scaling is ATK/HP/DEF.
- Source damage type maps to calculator id via `damageTypeMap`; unmapped types return null (user picks DMG type manually). `Tune Rupture - Shifting` -> `tuneRupture`.
- MV for skill level 1..10 (clamped). "Sum all hits" adds MV of damage hits with the same scaling stat; "sum all skills" picks the scaling stat with the largest total. Per-cast hit counts in a rotation are **not** modeled (rotation DPS is a roadmap item).
- Picking a hit fills `mvPct`, `damageType`, `scalingType`, and stores `pickedMv`; editing MV afterwards marks it as manually edited.
- Changing character clears skill, hit, weapon selection (`BuildInputs.svelte`).

## 5. Weapon passives (VERIFIED: `calc/weapon.ts`, `scripts/encore-helpers.ts`, `weapon.test.ts`)

- Passive text is parsed at sync time into `effects[]` (`stat`, `scope`, `values[R1..R5]`, `maxStacks`, `triggered`, `team`).
- Kind: `other` -> text only; `triggered` -> user toggle; otherwise `permanent` (assumed already on the in-game attribute page, never added).
- Toggle effects apply only if: stat is not energyRegen; for ATK%/HP%/DEF% the scaling stat matches the build and a character is picked (flat = `(character.base.atk + weapon.atk90) * value%` for ATK, character base HP/DEF otherwise); for scoped stats the scope matches the build element or DMG type.
- Contribution mapping: critRate/critDmg add to those inputs; dmgBonus -> combat bonus; amplify; defIgnore; resShred. User inputs are never mutated; weapon contribution is summed in `toDamageInput`.
- Refinement R1..R5 clamped; stacks clamped to `maxStacks`; default toggle is off with max stacks.
- Team effects (`team: true`) are parsed but UI handling beyond the toggle is UNVERIFIED (see `KNOWN_ISSUES.md`).

## 6. Domain rules from the author's reference notes (NEEDS_CONFIRMATION)

Source: `reference/wuwa-damage-calculator/SKILL.md` (author's live testing). Enforced in code only where noted.

| Rule                                                                                       | Enforced in code?                                                                            |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Rule 1: check damage-type classification (some Liberation skills count as Resonance Skill) | No. User/picker responsibility; picker uses source type                                      |
| Rule 2: stat page is final; add only combat-triggered buffs                                | Yes for weapons (permanent effects skipped). Echo set / inherent skills: user responsibility |
| Rule 3: enemy RES 10%, own element 40%                                                     | Data matches (only 0.1/0.4 observed)                                                         |
| Rule 4: DEF reduction before DEF ignore; ignore does not touch attacker term               | Yes                                                                                          |
| Rules 5-6: idle Forte stacks, inherent skill buffs not in stat page                        | No (documentation only)                                                                      |

## 7. Echo scorer (VERIFIED: `calc/echoScore.ts`, `echoScore.test.ts`)

- 13 substat definitions with roll tables (8 rolls per % stat; flat ATK/DEF have 4). Test asserts they match `substatRows` in `data/substats.ts`.
- Priority text per character (`characters.json` -> `substats`) is parsed: `>`, `>=`, `>>>` start a new group; `=` and `/` stay in-group; repeated stats ignored; unknown tokens skipped. Conditional Energy Regen (note contains until/to/breakpoint/%...) has weight capped at 0.5.
- Group weights `[1, .8, .6, .45, .3, .2, .1]`. Per substat: `quality = value / maxRoll` (0-1), `points = quality * weight`. Score = total / ideal (five highest weights at max roll) * 100, rounded to 1 decimal. Grades S>=80, A>=65, B>=50, C>=35, else D. Max 5 substats.
- Generic priority used when no character or no build data: `genericPriority`.

## 8. Shared link (VERIFIED: `calc/share.ts`, `share.test.ts`)

Query keys (single mode): numeric `lv st cr cd mv sl fd eb tb gb cb amp sp elv res dr di rs`; enums `sc el dt e`; ids `c s h w`; plus `pmv` (picked MV), `r` (refine 1-5), `wt` (toggles `index.on.stacks,...`). Compare mode: `m=cmp` with `a.` / `b.` prefixed keys. Only values differing from defaults are written. Unknown keys and invalid values are ignored on decode.

## 9. Build library data

- Build advice per character is hand-curated markdown converted to JSON; text stays English by design. 61/61 characters have build data in `characters.json`; `reference/**` is not synced, so every new character needs a hand-written entry (see `KNOWN_ISSUES.md` item 16); `ROADMAP.md` item 7 marked done.
- Display joins game data (authoritative name/element/rarity/weapon/icon) with build advice by slug.
