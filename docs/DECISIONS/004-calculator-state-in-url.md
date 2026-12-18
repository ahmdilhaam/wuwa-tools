# ADR-004: Calculator state lives in the URL query

## Status

Accepted

## Context

ROADMAP item 1 (done): players need to share exact calculations. Implemented in commit e2507f9.

## Decision

`src/lib/calc/share.ts` serializes only fields that differ from `defaultBuild()` into short query keys; compare mode uses `m=cmp` with `a.`/`b.` prefixes. State is read after mount, written back with a 300 ms debounced `goto(..., { shallow: true, replace: true })`. No localStorage.

## Alternatives

ROADMAP proposed base64url JSON for compare mode; the shipped design uses prefixed keys for both modes. Other alternatives UNVERIFIED.

## Consequences

- Links are human-readable and tolerant of unknown params.
- Each new `BuildState` field needs a key in `share.ts` (AGENTS.md rule).
- Weapon toggles are encoded as `index.on.stacks` and depend on the weapon's `effects[]` order, which comes from the sync parser: re-parsing after a patch could change meaning of old links (risk, NEEDS_CONFIRMATION).
- Ids in old links may point to removed data; consumers must tolerate missing characters/weapons.

## References

`src/lib/calc/share.ts`, `share.test.ts`, `calculator/+page.svelte`
