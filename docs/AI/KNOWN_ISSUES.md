# Known Issues and Technical Debt

All items VERIFIED by reading code or running commands on 2026-12-15 unless noted.

| # | Issue | Evidence | Impact |
|---|---|---|---|
| 1 | RESOLVED 2026-12-15: weapon, skill, sonata-set and echo icons are now self-hosted as WebP (`static/img/{weapons,skills,sonata,echoes}`) | `sync-encore.ts` `localizeIcons` | Repo grows by ~2.9 MB of binaries |
| 2 | Hardcoded counts on home page (`count: 37`, `count: 125`) | `routes/[[lang=lang]]/+page.svelte:35-36` | Drift after sync (`meta.json` has real counts) |
| 3 | `echo-sets.ts` hand data has its own `bonuses` and `verified` fields, but `echo-sets/+page.svelte` renders bonuses from `sonata-sets.json` and only uses `abbrev`, `note`, `forCharacter` from hand data; `echoSetGroups` has no other reference | page lines 31-40, grep | Possibly dead data. Confirm before deleting |
| 4 | Mixed import styles: relative extensionless (`./damage`) in `calc/` vs `#lib/...ts` | grep | Cosmetic; prefer `#lib` for new code |
| 5 | No linter, formatter, coverage, component or e2e tests. CI exists (`.github/workflows/ci.yml`: test, check, build; green on GitHub 2026-12-15, runs 1-2 on `main`) | repo root | Style enforced only by convention |
| 6 | `.npmrc` `engine-strict=true` without `engines` | `.npmrc`, `package.json` | No effect |
| 7 | `src/lib/data/i18n/skills/batches.json` unreferenced | grep over `src`, `scripts`, `*.md` | Probably translation-batching leftover. UNVERIFIED |
| 8 | `DEVELOPMENT.md` says "UI text and code comments are Indonesian", but comments were translated to English in 861b31b | `DEVELOPMENT.md` Notes vs commit | OUTDATED for comments. Existing doc left unedited |
| 9 | `reference/**/SKILL.md` carry skill-style frontmatter from the author's other content workflow (mention a React artifact and another person's name); they are data inputs, not instructions | `reference/` | Agents may mistake them for instructions; `AGENTS.md` warns. Harnesses that auto-discover `SKILL.md` files might load them: UNVERIFIED |
| 10 | Shared links store weapon toggles by effect index | `share.ts` `encodeToggles` | Re-parse after a patch can change meaning of old links (NEEDS_CONFIRMATION) |
| 11 | Weapon effects with `team: true` only get a tag in the UI; no other handling found | `BuildInputs.svelte:317` | Behavior beyond the toggle UNVERIFIED |
| 12 | `hreflang` URLs relative, no sitemap, no per-page meta description | `+layout.svelte`, ROADMAP 8 | SEO |
| 13 | Fresh worktree has no `node_modules`; `bun run test` fails until `bun install` | observed | Setup step |
| 14 | Calculator models one hit; no rotation/hit-count support | `skills.ts` comment, ROADMAP 2 | Feature gap |
| 15 | RESOLVED 2026-12-15: the patch data (new character Lily, new weapon Lullaby, reworded Unspoken Rue passive, changed text in 6 skills) was synced and translated; `i18n:apply` reports 0 missing | `bun run sync`, `bun run i18n:apply` | none |
| 16 | RESOLVED 2026-12-15: Lily had no build advice because `reference/wuwa-core/references/characters/*.md` is hand-written from community guides, not synced. Entry added to `spectro.md` from Prydwen, Game8, WuWa Wiki and Wutheringlab (patch 3.8); `data/characters.json` now has 61 entries. `convert-characters.ts` hard-codes the expected count (61): bump it when adding a character | `bun scripts/convert-characters.ts` prints 61 | Every new character needs a reference entry or its page has no build advice (`build: null` in `merged.ts`) |
| 17 | NEEDS_UPDATE: Lily's build advice is provisional (patch 3.8). Her best team is probably not released yet, and her full ATK buff is only usable with S6 Hsin. Re-check the `Teams`, `Notes` and `Sequences` lines of her entry when a new Unison or Echo Skill character is released (patch 4.0 on 2026-12-22 or later) or when she reruns; also compare Echo set and weapon picks against newer guides. The entry carries a `- **Needs update:**` line, which sets `needsUpdate: true` in `characters.json`; the site then shows a "Belum final" / "Not final" badge on the characters list and a notice on the Build tab. Delete that line after re-checking and rerun `convert-characters.ts` to remove the label | `reference/wuwa-core/references/characters/spectro.md` (grep `Needs update`); Prydwen Lily guide, "Meta Position & Conclusion" | Advice may be outdated after 4.0. After editing: `bun scripts/convert-characters.ts`, then test, check, build |
