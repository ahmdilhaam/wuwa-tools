# Security

Scope: public static site with no accounts, server, database or secrets. Audit is by code reading and grep; not a penetration test.

| Area | Finding |
|---|---|
| Authentication / authorization / RBAC | None exist (VERIFIED: no auth code, no server endpoints; adapter-static) |
| Secrets | None in repo. No env vars read. `.gitignore` excludes `.env*` (except `.env.example`, `.env.test`). Do not add secrets to docs or data |
| Input validation | Calculator numeric inputs coerced by `num()`. URL query decoded defensively in `share.ts`: ids `/^[a-z0-9_-]{1,64}$/i`, enums whitelisted, numbers must be finite, toggle string regex-validated, unknown keys ignored |
| XSS | Svelte escapes interpolations. Only 2 `{@html}` uses, both in `characters/[slug]/+page.svelte` through `inlineMd()` which HTML-escapes first and then allows only `**bold**`. Any new `{@html}` must go through `escapeHtml` |
| Data trust | Generated JSON comes from a third-party API at dev time and is committed; text is rendered through the same escaped paths. Review `git diff` of `src/lib/data/game/` after `bun run sync` |
| Client storage | None (`localStorage`, `sessionStorage`, cookies not used) |
| Third-party requests at runtime | None found (VERIFIED 2026-12-15): all icons (`/img/...`) and fonts are self-hosted; `build/` HTML contains no `api.encore.moe` reference. No CSP header is configured |
| HTTP headers | `vercel.json` sets only a long immutable `Cache-Control` for `/img/characters/*`. No CSP/security headers configured |
| Supply chain | All dependencies are devDependencies installed via bun lockfile. Keep `bun.lock` committed |
| Uploads / API / DB security | Not applicable |
| Legal | Fan project; game data and assets owned by Kuro Games (`README.md`, `LICENSE` is MIT for source only) |

## Constraints for contributors

- Never introduce server routes that require secrets without updating this file and adding an ADR.
- Keep `sync` polite (concurrency 4, retries, timeouts) toward `api-v2.encore.moe`.
