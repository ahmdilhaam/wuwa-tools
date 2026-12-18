# ADR-003: Path-prefix i18n with typed dictionaries

## Status

Accepted

## Context

Audience is Indonesian first, English second. Introduced in commit a811ec5 (2026-10-06).

## Decision

- Optional route param `[[lang=lang]]` (`src/params.ts`): `/en/...` is English, no prefix is Indonesian (default).
- UI strings in typed dictionaries: `id.ts` is the shape source of truth; `en.ts` uses `satisfies Dict`, so key drift fails `bun run check`.
- `t()`, `localize()`, `gameText()`, `formatNumber()` in `src/lib/i18n/index.svelte.ts`.
- `<html lang>` set in `hooks.server.ts` and synced on client navigation in the layout.
- Build advice text stays English by design (DEVELOPMENT.md/ROADMAP.md).

## Alternatives

Not documented. UNVERIFIED.

## Consequences

- Every page prerendered twice; every new string needs two entries.
- Internal links must use `localize()`.
- `hreflang` links are relative (ROADMAP item 8 plans absolute URLs).
- Language switcher keeps query/hash only after mount.

## References

`src/params.ts`, `src/lib/i18n/`, `src/hooks.server.ts`, `src/routes/[[lang=lang]]/+layout.svelte`
