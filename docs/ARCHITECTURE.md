# Architecture

## High level

Static site. No server code runs in production. `src/hooks.server.ts` only runs during prerender (fills `<html lang>`).

```mermaid
flowchart LR
    subgraph Offline["Developer machine (manual)"]
        API[(api-v2.encore.moe)] -->|bun run sync| GAME[src/lib/data/game/*.json + static/img/*]
        MD[reference/wuwa-core/*.md] -->|convert-characters.ts| CHARS[src/lib/data/characters.json]
        OVER[src/lib/data/i18n overlays] -->|i18n:apply, also run by sync| GAME
    end
    subgraph Build["bun run build (vite + adapter-static)"]
        GAME --> PRE[Prerender crawl]
        CHARS --> PRE
        HAND[hand-written TS data: echo-sets, weapons, mechanics, substats] --> PRE
        PRE --> OUT[build/ : 134 index.html + chunks]
    end
    OUT --> CDN[Static hosting, Vercel config in repo]
    CDN --> BROWSER[Browser: hydrate, client routing, calculator in-memory]
```

## Layers (VERIFIED by import inspection)

```mermaid
flowchart TD
    Routes["src/routes/[[lang=lang]]/** (pages)"] --> Calc["src/lib/calc (pure TS + 2 components)"]
    Routes --> Data["src/lib/data (json + hand TS)"]
    Routes --> I18n["src/lib/i18n"]
    Routes --> UI["src/lib/ui (small components)"]
    Calc --> Data
    Calc -. types only .-> I18n
    Data --> GameTypes["data/game/types.ts"]
```

- `calc/` imports data JSON (`monsters.json`, `characters.json`) and lazy-loads `skills/*.json` and `weapons.json`.
- `calc/weapon.ts` and `calc/skills.ts` import only _types_ (`DictKey`, `Params`) from the i18n module; translation is injected via a `Translate` function argument to keep them pure.
- `data/merged.ts` joins `game/characters.json` (authoritative name/element/rarity/weapon/icon) with `characters.json` (build advice) by slug. A character without build advice renders "no build data yet".

## Routing and i18n lifecycle

- All routes live under `src/routes/[[lang=lang]]/`. Matcher `src/params.ts`: only `en` matches; Indonesian has no prefix.
- `+layout.ts`: `prerender = true`, `trailingSlash = 'always'`.
- Errors: `src/lib/ui/ErrorView.svelte` is shared by `routes/[[lang=lang]]/+error.svelte` (inside the site layout, localized) and `routes/+error.svelte` (root fallback with its own CSS, used when the layout itself fails). `routes/[[lang=lang]]/[...rest]/+page.ts` throws 404 for unmatched URLs; the adapter writes `404.html` (`fallback`) so Vercel serves it with status 404 and the client router renders the page.
- Speed Insights: `injectSpeedInsights()` from `@vercel/speed-insights/sveltekit-next` in `+layout.svelte`. Do not use `@vercel/speed-insights/sveltekit`: it imports `$app/stores`, removed in SvelteKit 3 (`app_stores_removed`). The script URL `/_vercel/speed-insights/script.js` exists only on Vercel; e2e stubs it.
- `vite.config.ts`: `prerender.entries = ['*', '/en/']`. `characters/[slug]/+page.ts` exports `entries()` producing every slug for both languages.
- Locale at runtime = `page.params.lang === 'en' ? 'en' : 'id'` (`getLocale()`); `t()` resolves dotted keys in the typed dictionaries.
- Language switcher links preserve query/hash only after mount (`enableLocationSuffix`), because query/hash can't be read during prerender and must match SSR output at hydration.

## Request lifecycle

1. Static file served (HTML already rendered for the locale/page).
2. Client hydrates; SvelteKit client router handles later navigation (`data-sveltekit-preload-data="hover"` in `app.html`).
3. Character detail: `load()` returns the merged view and (via `import.meta.glob`) that character's skill JSON; 404 via `error()` for unknown slug.
4. Calculator: after mount `decodeShare(location.search)` fills state; on change a 300 ms debounced `goto(..., { shallow: true, replace: true })` rewrites the query (`encodeShare`).

## Data flow inside the calculator

```mermaid
flowchart LR
    UI[BuildInputs.svelte] --> BS[BuildState percent units]
    PICK[skill/weapon pickers] --> BS
    BS --> TDI["toDamageInput() + weaponContribution()"]
    TDI --> CD["calculateDamage()"]
    CD --> RES[DamageBreakdown -> results + SignalChain]
    BS --> SH["encodeShare() -> URL query"]
```

Skill picker fills `mvPct`, `damageType`, `scalingType` and remembers `pickedMv` to detect manual edits. Weapon passive contributions are added in `toDamageInput`; user inputs are never mutated.

## Code splitting

- 60 skill JSON files: lazy per character (`skillLoader.ts`, character page glob).
- `weapons.json` (125): lazy via `weaponStore.svelte.ts`, started after mount.

## Not applicable (VERIFIED absent)

Authentication/authorization, database, background jobs, queues, caches, service-to-service calls, runtime environment variables. Only CI: `.github/workflows/ci.yml` (test, check, build). `ROADMAP.md` item 6 (scheduled sync) is not implemented.
