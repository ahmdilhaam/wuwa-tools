# Example: add a page (replaces generic "create endpoint")

There are no API endpoints; the unit of delivery is a prerendered page. Reference implementation: `src/routes/[[lang=lang]]/echo-scorer/+page.svelte` (added in commit 862c971).

## Flow

1. Create `src/routes/[[lang=lang]]/<name>/+page.svelte`. No `+page.ts` needed: `+layout.ts` already sets `prerender = true` and `trailingSlash = 'always'`.
2. Strings: add a block to `src/lib/i18n/dict/<area>.id.ts` and the same shape to `<area>.en.ts` (the `en` file is typed against the `id` one). A new area file must also be registered in `src/lib/i18n/id.ts` and `en.ts`.
3. Page `<title>`: follow existing pages (`t('library.pageTitle', { name })` or a dedicated key such as `calc.page.metaTitle`).
4. Nav: add to the `nav` array in `src/routes/[[lang=lang]]/+layout.svelte` and add `layout.nav.<key>` to both `id.ts` and `en.ts`.
5. Optional home entry: `library` list in `src/routes/[[lang=lang]]/+page.svelte` (note: it hardcodes counts, see KNOWN_ISSUES).
6. Links inside the page: `href={localize('/<name>/')}`. Numbers: `formatNumber()`.
7. Dynamic params: export `entries()` from `+page.ts` returning every combination for **both** languages (see `characters/[slug]/+page.ts`: `{ slug }` and `{ lang: 'en', slug }`).

## Conventions

- Heavy JSON (weapons, skills) must be lazy-loaded (`import()` / `import.meta.glob`), not statically imported into shared chunks.
- Do not read `location`/`window` during prerender; do it in `onMount` (pattern in `calculator/+page.svelte`).
- Keep accessible labels (`aria-*`, visible labels) like sibling pages.

## Common mistakes

- Using `$lib/...` (does not exist) or omitting the `.ts` extension in `#lib` imports.
- Hardcoding `/path/` without `localize()`, which breaks `/en/`.
- Adding a dictionary key to only one language (caught by `bun run check`).
- Forgetting `entries()` for dynamic routes: the crawler may not find them.

## Verify

```sh
bun run check
bun run build
ls build/<name>/index.html build/en/<name>/index.html
```
