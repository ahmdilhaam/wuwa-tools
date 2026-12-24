# Example: refresh data after a game patch (replaces generic "database migration")

There is no database; "migration" = regenerating committed JSON. Full table in root `DEVELOPMENT.md`.

## Flow

1. `bun install` (if needed), then `bun run sync` (`--no-cache` to refetch; raw responses cached in `.cache/encore/`, git-ignored).
   - Fetches characters, weapons, sonata sets, echoes, monsters from `https://api-v2.encore.moe/api`, self-hosts icons as content-hashed WebP (characters 160 px, others 96 px) under `static/img/{characters,weapons,skills,sonata,echoes}/`, writes `src/lib/data/game/*.json` and `skills/*.json`, applies Indonesian overlays, writes `meta.json`.
   - Exits non-zero on invalid source data (`fail()` in `scripts/sync-encore.ts`).
   - The summary lists untranslated templates, e.g. `16 templat belum diterjemahkan`.
2. `bun run i18n:extract` writes `<slug>.source.json` and creates an empty `<slug>.id.json` for new characters (never overwrites overlays).
3. Fill overlays (`src/lib/data/i18n/skills/<slug>.id.json`, `weapon-passives.id.json`): key = English template with `{0}`, `{1}`...; keep placeholders identical and follow `glossary.md`.
4. `bun run i18n:apply` (add `--list` to print missing templates). Fails on placeholder mismatch.
5. Build advice for new characters (not synced, written by hand from community guides): add an entry to `reference/wuwa-core/references/characters/<element>.md` in the existing format (note sources and date) and to `index.md`, bump the expected count in `scripts/convert-characters.ts`, then run `bun scripts/convert-characters.ts` (prints a gap report). The `Substats` line must hold at least 3 stats separated by `>` so the echo scorer can parse it (`echoScore.test.ts` checks this). To flag an entry as not final, add a `- **Needs update:** <why and when to re-check>` line under its heading: the site then shows a "Not final" label (list badge + Build tab notice). Delete the line when the advice is reviewed.
6. Review `git diff --stat src/lib/data/ static/img`, then `bun run test && bun run check && bun run build`.
7. Commit `src/lib/data/i18n/` with the regenerated `src/lib/data/game/` together.

## Unreleased content (do not leak)

The API publishes characters and weapons before they are playable. Anything announced but not yet released is listed in `src/lib/data/upcoming.json` (name, element, rarity, weapon type only). `bun run sync` skips those slugs/ids, and the site shows them as "Segera hadir / Coming soon" tiles (characters list, home roster, weapons list) with no link, kit, icon, stats or build advice. Do not write build advice for them or mention them in other characters' advice (`src/lib/data/upcoming.test.ts` enforces this).

On release day: remove the entry from `upcoming.json`, run `bun run sync`, `bun run i18n:extract`, translate, add build advice, bump the expected count in `scripts/convert-characters.ts`, update the home page counts.

## Pitfalls

- Never hand-edit generated JSON; edits are overwritten on next sync.
- Home page counts for weapons/sonata sets are hardcoded in `routes/[[lang=lang]]/+page.svelte` (`count: 37`, `count: 125`): update when counts change.
- Enemy default `mourning-aix` and tests depending on enemy names can break if upstream renames.
- Only `src/lib/data/game/meta.json` records when the last sync happened (2026-12-15 at last sync).
- Weapon passive parsing is heuristic (`parseWeaponEffects`, `triggered` flag): spot-check new weapons in the calculator.
