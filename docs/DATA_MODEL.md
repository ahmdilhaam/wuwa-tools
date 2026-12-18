# Data Model

There is **no database**. Data = committed JSON and TypeScript modules. (The generic `DATABASE.md` slot is therefore replaced by this file; there are no migrations, schemas, transactions or credentials.)

## Datasets

| File                                                             | Origin                                                                                | Shape (see `src/lib/data/game/types.ts`)                                                                                    | Count (2026-12-15 sync)                                 |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `data/game/characters.json`                                      | `bun run sync`                                                                        | `GameCharacter` (id, ids[], slug, name, element, rarity, weaponType, icon, base{atk,hp,def} Lv90)                           | 61 (65 ids; male/female Rover share a slug per element) |
| `data/game/skills/<slug>.json`                                   | sync                                                                                  | `CharacterSkills`: `skills[]` (`GameSkill`: description `Localized`, attributes, `hits[]` with `mv[10]`), `sequences[]` (6) | 61 files                                                |
| `data/game/weapons.json`                                         | sync                                                                                  | `GameWeapon`: atk90, secondary, passive{name, r1..r5 `Localized`, `effects[]`}                                              | 125                                                     |
| `data/game/sonata-sets.json`                                     | sync                                                                                  | `SonataSet` + `bonuses[]`                                                                                                   | 37                                                      |
| `data/game/echoes.json`                                          | sync                                                                                  | `GameEcho` (id, name, element, icon, setIds)                                                                                | 271                                                     |
| `data/game/monsters.json`                                        | sync                                                                                  | `GameMonster` with `res` per element (fractions)                                                                            | 159                                                     |
| `data/game/meta.json`                                            | sync                                                                                  | `SyncMeta`: fetchedAt, counts, `idLocalized` flags                                                                          | 1                                                       |
| `data/characters.json`                                           | `scripts/convert-characters.ts` from `reference/wuwa-core/references/characters/*.md` | `Character` (sections: echo, weapons, stats, forte, substats, teams, rotation, sequences, notes, other)                     | 60                                                      |
| `data/i18n/weapon-passives.{source,id}.json`                     | extract / hand translation                                                            | `{ "template with {0}": "terjemahan {0}" }`                                                                                 | n/a                                                     |
| `data/i18n/skills/<slug>.{source,id}.json`                       | same                                                                                  | same                                                                                                                        | 61 each                                                 |
| `static/img/characters/<slug>.<hash>.webp`                       | sync via `sharp` (160 px)                                                             | content-hashed portraits                                                                                                    | 61                                                      |
| `static/img/{weapons,skills,sonata,echoes}/<name>.<hash>.webp`   | sync via `sharp` (96 px, q75)                                                         | content-hashed icons, one file per distinct source URL; `<name>` is the kebab-cased source file name                        | weapons 125, skills 440, sonata 37, echoes 195          |
| `data/echo-sets.ts`, `weapons.ts`, `mechanics.ts`, `substats.ts` | hand-written                                                                          | `EchoSet`, `Weapon`, `MechanicBlock`, `SubstatRow`, `LocalizedText`                                                         | small                                                   |

## Relationships

```mermaid
erDiagram
    GAME_CHARACTER ||--o| BUILD_CHARACTER : "slug"
    GAME_CHARACTER ||--|| CHARACTER_SKILLS : "slug (file name)"
    GAME_CHARACTER }o--o{ GAME_WEAPON : "weaponType == type (picker filter)"
    SONATA_SET }o--o{ GAME_ECHO : "echoIds / setIds"
    SONATA_SET ||--o| HAND_ECHO_SET : "normalizeName(name)"
    GAME_WEAPON ||--o| HAND_WEAPON : "normalizeName(name)"
    GAME_MONSTER ||--|| ENEMY_PRESET : "derived in calc/enemies.ts"
```

Joins are by convention (slug, normalized name), not enforced constraints. `echo-sets/+page.svelte` has an alias table (`reelsofsplicedmemories` -> `reelofsplicedmemories`) for a known name mismatch.

## Integrity rules (VERIFIED)

- `sync-encore.ts` `fail()`s (exit 1) on: empty required field, empty endpoint, unknown element/weapon type/rarity, duplicate slug, missing Lv90 values. Warns when a character does not have 6 sequences.
- `i18n:apply` throws when overlay placeholders do not match the source; reports missing and stale keys.
- Tests read the generated files (`sync-encore.test.ts` iterates `skills/*.json`, `weapons.json`) to guard shape.
- Generated JSON is committed; `.cache/encore/` (raw API cache) is git-ignored and absent until `sync` runs.

## Localization model

`Localized = { en, id }`. Source API has no Indonesian text (`meta.json` `idLocalized` all false), so `id` starts as a copy of `en` and the overlay replaces it. Overlay keys are English text with numbers replaced by `{0}`, `{1}`... so one translation covers every refinement/level. Rules: `src/lib/data/i18n/glossary.md`. Untranslated text falls back to English on the site. Current gap: 0 untranslated templates (`bun scripts/apply-weapon-i18n.ts --list` reported 0 for weapons and 60 characters).

## Query considerations

Everything is in memory on the client. `weapons.json` and per-character skills are lazy chunks; avoid importing them statically into the calculator entry chunk (see `ARCHITECTURE.md`).

## Unknown

`src/lib/data/i18n/skills/batches.json`: not referenced by any script/doc found by grep. Purpose UNVERIFIED (likely translation batching leftover).
