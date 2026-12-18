# ADR-002: Generated game data is committed

## Status

Accepted

## Context

Game facts come from `api-v2.encore.moe`; build advice from markdown in `reference/`. DEVELOPMENT.md: "Generated JSON is committed so the build stays fully static."

## Decision

Scripts (`scripts/sync-encore.ts`, `scripts/convert-characters.ts`) write JSON under `src/lib/data/` and icons under `static/img/{characters,weapons,skills,sonata,echoes}/`; outputs are committed. Raw API cache (`.cache/encore/`) is ignored.

## Alternatives

Fetch at build time (rejected implicitly by the sentence above; detailed reasoning UNVERIFIED).

## Consequences

- Builds are offline and deterministic; diffs of data are reviewable.
- Repo contains large generated files (342 tracked files, ~60 skill JSONs).
- Must not hand-edit generated files.
- Freshness depends on someone running sync (ROADMAP item 6 proposes a scheduled action).
- All icons are self-hosted as WebP (characters 160 px; weapons, skills, sonata, echoes 96 px). Adds ~2.9 MB of committed binaries to the repo; stale files are deleted by the next sync.

## References

`DEVELOPMENT.md`, `scripts/`, `src/lib/data/game/meta.json`
