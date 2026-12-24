# ADR-001: Fully static prerendered site

## Status

Accepted

## Context

Content is read-only reference data plus a client-side calculator. Commit d2acf9e scaffolded the project with adapter-static; c8b1bc4 configured Vercel for the static output.

## Decision

Use SvelteKit with `adapter-static`, `prerender = true`, `trailingSlash = 'always'` (`src/routes/[[lang=lang]]/+layout.ts`), prerender entries `['*', '/en/']`, `fallback: '404.html'` (added for the 404 page; see ARCHITECTURE).

## Alternatives

Not documented in the repo. UNVERIFIED.

## Consequences

- No server, DB or secrets; cheap hosting (`vercel.json` sets `framework: null`, output `build`).
- 134 pages generated (2 x 67); build ~20 s.
- Anything needing query/hash/window must run after mount.
- Dynamic routes need explicit `entries()`.
- Data changes require a rebuild/redeploy.

## References

`vite.config.ts`, `vercel.json`, `src/routes/[[lang=lang]]/+layout.ts`
