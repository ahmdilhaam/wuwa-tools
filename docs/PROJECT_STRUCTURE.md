# Project Structure

```text
.
├── package.json, bun.lock, .npmrc     scripts, deps (engine-strict=true but no "engines" field)
├── vite.config.ts                     runes forced; adapter-static; prerender entries
├── svelte config                      inline in vite.config.ts (no svelte.config.js)
├── tsconfig.json                      extends $app/tsconfig, strict
├── vercel.json                        bun build, output "build", trailingSlash, immutable cache for /img/characters/*
├── README.md / DEVELOPMENT.md / ROADMAP.md   product, dev notes, planned work
├── src/
│   ├── app.html, app.css, app.d.ts    shell (lang placeholder), global styles (single 417-line file), ambient types
│   ├── hooks.server.ts                fills <html lang> from URL prefix (prerender time)
│   ├── params.ts                      `lang` route matcher
│   ├── routes/[[lang=lang]]/          all pages: +layout(.ts/.svelte), +page (home), calculator, characters(/[slug]), echo-scorer, echo-sets, weapons, mechanics
│   └── lib/
│       ├── calc/                      damage engine, BuildState, weapon effects, skills helpers, enemies, share (URL), echoScore, 2 Svelte components, weaponStore, *.test.ts
│       ├── data/
│       │   ├── game/                  GENERATED from encore.moe (characters, weapons, echoes, sonata-sets, monsters, meta, skills/*.json, types.ts)
│       │   ├── i18n/                  Indonesian overlays for game text (+ glossary.md, batches.json)
│       │   ├── characters.json        GENERATED from reference markdown; characters.ts typed access
│       │   ├── merged.ts              game + build data join (CharacterView)
│       │   ├── echo-sets.ts, weapons.ts, mechanics.ts, substats.ts   hand-written bilingual data
│       │   ├── types.ts, format.ts    shared types; inlineMd (escapeHtml is internal)
│       ├── i18n/                      index.svelte.ts (t, localize, gameText, formatNumber), id.ts, en.ts, dict/{calc,library,echo}.{id,en}.ts, types.ts
│       ├── ui/                        ElementChip, FlagId, FlagUk, IconSelect (ARIA combobox), Portrait, Rarity
│       └── assets/favicon.svg
├── scripts/                           bun scripts: sync-encore, encore-helpers, convert-characters, extract/apply-weapon-i18n, sync-encore.test.ts
├── static/                            robots.txt, img/{characters,weapons,skills,sonata,echoes}/*.webp (~850 content-hashed icons, generated)
├── reference/                         INPUT DATA: wuwa-core (markdown knowledge library), wuwa-damage-calculator (formula/rules write-up). Not agent skills.
├── docs/, .agents/skills/             this knowledge base
└── (ignored) node_modules, .svelte-kit, build, .cache/encore, .serena
```

## Entry points

- Browser: `src/app.html` -> `routes/[[lang=lang]]/+layout.svelte`.
- Build: `vite build` (config in `vite.config.ts`). Dev: `vite dev`.
- Data scripts: `scripts/*.ts`, run with `bun` (see `package.json`).

## Where to look

| Task                   | Location                                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| Formula change         | `src/lib/calc/damage.ts` + `damage.test.ts`                                                              |
| New calculator input   | `calc/build.ts`, `calc/share.ts`, `BuildInputs.svelte`, `i18n/dict/calc.*.ts`, `calculator/+page.svelte` |
| New page               | `src/routes/[[lang=lang]]/<name>/+page.svelte`, nav in `+layout.svelte`, `layout.nav.*` keys, home links |
| UI strings             | `src/lib/i18n/dict/` and `id.ts`/`en.ts`                                                                 |
| Weapon passive parsing | `scripts/encore-helpers.ts` (`parseWeaponEffects`)                                                       |
| Enemy presets          | derived from `data/game/monsters.json` in `calc/enemies.ts`                                              |
| Tests                  | `src/lib/calc/*.test.ts`, `scripts/sync-encore.test.ts`                                                  |
| Migrations             | none (no database)                                                                                       |
