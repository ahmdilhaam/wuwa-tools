# AI Work Changelog

Development-process log for agents. Product history is in `git log`; there is no release changelog in the repo (so this file does not duplicate one).

## 2026-12-15

- Added `AGENTS.md`, `CLAUDE.md`, `docs/**`, `.agents/skills/**`; added a documentation section to `README.md`.
- No application source, data, dependency or config change.
- Baseline recorded: 96 tests pass, `svelte-check` 0 errors / 0 warnings (254 files), build 134 pages.
- `bun install` was run in this worktree (creates untracked-but-ignored `node_modules`); `bun run build` created ignored `build/` and `.svelte-kit/`.

## 2026-12-15 (second change set)

- `scripts/sync-encore.ts`: new `localizeIcons`, `applyIconMap`, `localizeSkillIcons`; weapon, skill, sonata-set and echo icons are downloaded, resized to 96 px WebP (q75) with content-hashed names under `static/img/{weapons,skills,sonata,echoes}/`; JSON `icon` fields now hold `/img/...` paths; stale files are deleted per folder. `meta.json` counts gained `skillIcons`, `weaponIcons`, `sonataIcons`, `echoIcons`.
- `vercel.json`: immutable cache header now covers all five image folders.
- `.github/workflows/ci.yml`: test, check, build on push to main and PRs (bun 1.3.3, frozen lockfile).
- Data: generated JSON diff is icon fields only (a full sync also returned new-patch data; that was reverted, see `KNOWN_ISSUES.md` item 15). `static/img` went from 0.5 MB to 2.9 MB.
- Verified: 96 tests pass, `svelte-check` 0/0, build ok, 1094 icon paths all exist in `build/`, no `api.encore.moe` in prerendered HTML.
