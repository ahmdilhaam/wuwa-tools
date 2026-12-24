# AI Work Changelog

Development-process log for agents. Product history is in `git log`; there is no release changelog in the repo (so this file does not duplicate one).

## 2026-12-24

- Vercel Speed Insights added (`sveltekit-next` entry; the plain `sveltekit` entry crashes hydration with `app_stores_removed` on SvelteKit 3). Styled, localized error pages (`ErrorView.svelte`, `+error.svelte` x2, catch-all 404 route, `layout.error.*` keys, adapter `fallback: '404.html'`). e2e: 404 tests added, Speed Insights script stubbed. 99 unit, 20 e2e, check, eslint, knip pass.

- `bun run sync --no-cache` (patch 4.0): new character Anna, new weapons Nightmare's Desire and Old Fang, sonata sets Thorns of Ambition and Vow for Tomorrow, 22 echoes, 14 monsters. Anna's skill overlay and 9 weapon passives translated; Anna build advice added to `fusion.md` (Prydwen, Mobalytics, WuWaBuild); characters.json regenerated (62 characters, `convert-characters.ts` expected count 62).
- `localizeIcons` in `scripts/sync-encore.ts`: an HTTP 404 icon is now a warning (remote URL kept) instead of aborting the sync; other errors stay fatal.
- Unreleased content policy: Lucielle and Meow are announced but not released, so they are listed in `src/lib/data/upcoming.json`, skipped by sync, and shown only as "Coming soon" (`library.comingSoon`). Removed their data, skill overlays and build advice. Guard test: `src/lib/data/upcoming.test.ts`.
- Home page counts: sonata sets 39, weapons 127.

## 2026-12-17

- Added husky (`.husky/pre-commit`: `bunx lint-staged`, `bun run check`), lint-staged, ESLint (`eslint.config.js`), Prettier (`.prettierrc`, `.prettierignore`), knip (`knip.json`), jsdom + jest-dom Vitest setup (`vitest-setup.ts`, `vite.config.ts` `test` block), Playwright (`playwright.config.ts`, `e2e/`), `scripts/optimize-images.mjs` (`images`, `prebuild`). New scripts: `lint`, `format`, `knip`, `test:unit`, `test:e2e`, `images`.
- knip cleanup: un-exported internal-only symbols (`baseDamage`, `enemyBaseDef`, `groupWeights`, `conditionalWeightCap`, `gradeThresholds`, `idealPoints`, `emptyContribution`, `scopeLabel`, `escapeHtml`, `stripLocale`, types `ScoredSubstat`, `EnemyElement`, `EffectKind`); deleted `getCharacter`, `echoSetGroups`, `LOCALES`, `parseMultiplier` alias, `src/lib/index.ts` and the `#lib` import alias (`#lib/*` kept).
- CI: installs Chromium and runs `test:e2e`.
- Verified: 96 unit tests, 18 e2e tests, `svelte-check` 0/0, `knip` clean. `bun run lint` initially failed on pre-existing code; fixed 2026-12-18 (one-time Prettier format of the repo, 2 ESLint rules relaxed, 3 documented inline disables); lint, 96 unit, 18 e2e, check, knip all pass.

## 2026-12-15

- Added `AGENTS.md`, `CLAUDE.md`, `docs/**`, `.agents/skills/**`; added a documentation section to `README.md`.
- No application source, data, dependency or config change.
- Baseline recorded: 96 tests pass, `svelte-check` 0 errors / 0 warnings (254 files), build 134 pages.
- `bun install` was run in this worktree (creates untracked-but-ignored `node_modules`); `bun run build` created ignored `build/` and `.svelte-kit/`.

## 2026-12-15 (third change set: patch data sync)

- Ran `bun run sync`: new character Lily, new weapon Lullaby, reworded Unspoken Rue passive, changed text in Camellya, Carlotta, Changli, Hsin, Suoming, Xiangli Yao skills. Counts now 61 characters, 125 weapons, 440 skill icons.
- Translations: added 16 Lily skill templates (`skills/lily.id.json`), 7 weapon passive templates, re-keyed 1 Hsin template (upstream fixed a typo), removed 4 stale weapon overlay keys. `i18n:apply` reports 0 missing.
- Home page weapon count 124 -> 125.
- `scripts/sync-encore.test.ts`: the skill round-trip test now compares skill files against `characters.json` slugs instead of a hardcoded 60.
- Verified: 96 tests pass, `svelte-check` 0/0, build 136 pages.

## 2026-12-15 (fourth change set: Lily build advice)

- `reference/wuwa-core/references/characters/spectro.md` + `index.md`: new Lily entry (patch 3.8) from Prydwen, Game8, WuWa Wiki and Wutheringlab, cross-checked against encore.moe kit data; places where the guides disagree are noted in the entry. Written by the assistant from those pages, not reviewed by a human.
- `scripts/convert-characters.ts`: expected character count 60 -> 61. `data/characters.json` regenerated (78 added lines, no other entry changed).
- First attempt at the `Substats` line had only 2 parseable stats and failed the `echoScore.test.ts` check; fixed by listing ER > HP% > HP > CRIT DMG > CRIT Rate.
- CI confirmed green on GitHub for both pushes (KNOWN_ISSUES item 5 updated). Verified: 96 tests pass, `svelte-check` 0/0, build 136 pages, Lily page shows build advice in both languages.
- Lily's entry is marked not final (`KNOWN_ISSUES.md` item 17): her best team is probably not released yet, so Teams/Notes/Sequences should be re-checked when a new Unison or Echo Skill character arrives (patch 4.0, 2026-12-22 or later) or she reruns.
- Visible label: a `- **Needs update:** ...` line in a reference entry makes `convert-characters.ts` set `needsUpdate: true` (`Character` type in `data/types.ts`). The characters list shows a badge (`library.characters.notFinal`) and the Build tab a notice (`library.detail.notFinalNotice`), both in id and en. Only Lily has it. Verified: 96 tests pass, `svelte-check` 0/0, build ok, label checked in a browser (id) and in built HTML (id, en).

## 2026-12-15 (second change set)

- `scripts/sync-encore.ts`: new `localizeIcons`, `applyIconMap`, `localizeSkillIcons`; weapon, skill, sonata-set and echo icons are downloaded, resized to 96 px WebP (q75) with content-hashed names under `static/img/{weapons,skills,sonata,echoes}/`; JSON `icon` fields now hold `/img/...` paths; stale files are deleted per folder. `meta.json` counts gained `skillIcons`, `weaponIcons`, `sonataIcons`, `echoIcons`.
- `vercel.json`: immutable cache header now covers all five image folders.
- `.github/workflows/ci.yml`: test, check, build on push to main and PRs (bun 1.3.3, frozen lockfile).
- Data: generated JSON diff is icon fields only (a full sync also returned new-patch data; that was reverted, see `KNOWN_ISSUES.md` item 15). `static/img` went from 0.5 MB to 2.9 MB.
- Verified: 96 tests pass, `svelte-check` 0/0, build ok, 1094 icon paths all exist in `build/`, no `api.encore.moe` in prerendered HTML.
