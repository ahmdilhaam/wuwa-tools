# ADR-005: Number-templated translation overlays for game text

## Status

Accepted

## Context

The source API has no Indonesian text (`meta.json` `idLocalized` all false). Weapon passives and skill descriptions repeat with different numbers per refinement/level (commits c76ec3f, 3306253).

## Decision

Overlay files `src/lib/data/i18n/**/*.id.json` map English text with numbers replaced by `{0}`, `{1}`... to Indonesian text. `sync` re-applies overlays and never overwrites them; `i18n:apply` validates placeholder multisets; untranslated text falls back to English. Term rules in `glossary.md`.

## Alternatives

Per-value translations (not chosen; explicit reasoning UNVERIFIED beyond the DEVELOPMENT.md statement that one template covers every refinement/level).

## Consequences

- Translation effort scales with distinct templates, not with levels.
- Placeholder mismatches fail hard.
- Stale keys are reported when upstream English changes.
- `<slug>.source.json` files are generated and committed alongside overlays.

## References

`DEVELOPMENT.md` (section "Translations of game text"), `scripts/encore-helpers.ts`, `scripts/apply-weapon-i18n.ts`, `scripts/extract-weapon-i18n.ts`
