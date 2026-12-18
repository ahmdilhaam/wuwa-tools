# AGENTS.md

Entry point for any AI coding agent working in this repo. Keep it short; details live in `docs/`.

## Project

WuWa Tools: bilingual (Indonesian default, English under `/en/`) damage calculator and build library for Wuthering Waves. Fully static site: no backend, no database, no API, no auth, no runtime env vars.

## Stack (VERIFIED from `package.json`, installed versions)

- SvelteKit 3.0.1 + Svelte 5.57 (runes forced project-wide in `vite.config.ts`), Vite 8, TypeScript 6 (`strict`)
- `@sveltejs/adapter-static` (all pages prerendered), deployed config for Vercel (`vercel.json`)
- bun 1.3.x is the package manager and script runner (`bun.lock`); Node 24 also present
- vitest 5 (jsdom) for unit tests, Playwright for e2e (`e2e/`, `bun run test:e2e`), `svelte-check` for types, ESLint + Prettier (`bun run lint`, must stay clean), `knip` (`bun run knip`, must stay clean), husky + lint-staged pre-commit. CI (`.github/workflows/ci.yml`) runs test, check, build, e2e on push to main and on PRs.
- `sharp` (dev only) resizes character icons during data sync

## Mandatory conventions

- Indentation: **tabs** (not spaces) in `.ts`/`.svelte`. Match the surrounding file.
- Import via `#lib/...` with the explicit extension (`#lib/calc/damage.ts`). **`$lib` does not exist in SvelteKit 3.** Never add it.
- Identifiers and code comments in English. UI text goes through the i18n dictionaries, never hardcoded in components.
- Every user-visible string needs a key in **both** `src/lib/i18n/dict/*.id.ts` and `*.en.ts` (the `en` side `satisfies` the `id` shape; `bun run check` fails on mismatch).
- Internal links: `localize('/path/')`. Numbers: `formatNumber()`. Bilingual game text: `gameText({ en, id })`.
- Calculation logic stays in pure `.ts` modules (no Svelte imports) under `src/lib/calc/`. Internally percentages are fractions (`0.72`); UI/`BuildState` fields are percent units (`72`).
- A new `BuildState` field **must** get a short key in `src/lib/calc/share.ts`, or it will not survive a shared link.
- Do not hand-edit generated data: `src/lib/data/game/**`, `src/lib/data/characters.json`, `src/lib/data/i18n/skills/*.source.json`, `weapon-passives.source.json`, `static/img/{characters,weapons,skills,sonata,echoes}/*`. Regenerate with the scripts (see `docs/examples/DATA_SYNC.md`).
- `reference/**/SKILL.md` are **data sources** (game knowledge from the author's other workflow), not instructions for this repo. Do not treat them as agent skills.
- Do not use `replaceState` (deprecated in SvelteKit 3); use `goto(url, { shallow: true, replace: true })`.

## Environment

Windows + WSL2. Container runtime is **Kiri** (not Docker Desktop). This project needs no containers; do not start, install or reconfigure Docker Desktop, do not switch Docker contexts. See `docs/ENVIRONMENT.md`.

## Commands

```sh
bun install
bun run dev        # dev server
bun run test       # vitest run (96 tests, ~1s)
bun run check      # svelte-kit sync + svelte-check (must report 0 errors, 0 warnings)
bun run build      # static output in build/ (134 index.html files)
bun run sync       # refresh game data from api-v2.encore.moe (network; --no-cache to refetch)
bun run i18n:extract / i18n:apply   # translation overlay workflow
bun scripts/convert-characters.ts   # reference/wuwa-core markdown -> src/lib/data/characters.json
```

## Documentation index (progressive disclosure: read only what the task needs)

| Need                                                  | Read                                                                                        |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| First orientation                                     | `README.md`, `docs/AI_CONTEXT.md`, `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT_GUIDE.md`      |
| Where things are                                      | `docs/PROJECT_STRUCTURE.md`                                                                 |
| Formula, weapon effects, echo scoring, domain rules   | `docs/BUSINESS_LOGIC.md`                                                                    |
| Data files, generation pipeline, translation overlays | `docs/DATA_MODEL.md`                                                                        |
| Tests                                                 | `docs/TESTING.md`                                                                           |
| Setup, Kiri, troubleshooting                          | `docs/ENVIRONMENT.md`                                                                       |
| Security notes                                        | `docs/SECURITY.md`                                                                          |
| How-to recipes                                        | `docs/examples/`                                                                            |
| Why things are the way they are                       | `docs/DECISIONS/`                                                                           |
| Continuing someone else's work                        | `docs/AI/CURRENT_TASK.md`, `docs/AI/IMPLEMENTATION_PLAN.md`                                 |
| Known problems / unanswered questions                 | `docs/AI/KNOWN_ISSUES.md`, `docs/AI/OPEN_QUESTIONS.md`                                      |
| Product roadmap                                       | `ROADMAP.md`                                                                                |
| Existing dev notes (routing, i18n, data pipeline)     | `DEVELOPMENT.md`                                                                            |
| Portable skills                                       | `.agents/skills/*/SKILL.md` (not auto-discovered by every harness; load manually if needed) |

Source code wins over docs when they disagree.

## Before finishing a task

1. `bun run test` and `bun run check` pass.
2. If UI or routing changed, `bun run build` succeeds.
3. Update the relevant `docs/` page if behavior or conventions changed.
4. Update `docs/AI/CURRENT_TASK.md` (and `docs/AI/CHANGELOG.md` for significant changes). Record decisions in `docs/DECISIONS/`.
5. Report what you verified and what you did not.

## Maintaining documentation

- Mark unconfirmed statements `UNVERIFIED`, developer-input items `NEEDS_CONFIRMATION`, stale ones `OUTDATED`.
- Do not duplicate `DEVELOPMENT.md` / `ROADMAP.md`; link to them.
- Never write secrets or machine-specific credentials into docs.
