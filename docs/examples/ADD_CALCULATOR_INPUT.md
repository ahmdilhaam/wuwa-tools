# Example: add or change a calculator input (replaces generic "update endpoint")

Files touched, in order. Reference: any existing field, e.g. `specialPct` (grep it).

1. `src/lib/calc/build.ts`: add field to `BuildState` (percent units, type `NumField`), set its default in `defaultBuild()`, convert in `toDamageInput()` (`num(b.x) / 100`).
2. `src/lib/calc/damage.ts`: add to `DamageInput` and `calculateDamage()` if it changes the formula; add the term to `DamageBreakdown` if the result panel should show it.
3. `src/lib/calc/share.ts`: add a **short, unused key** to `numKeys` (free number), `enumKeys` (closed set) or `idKeys` (free id). Without this the field is lost in shared links.
4. `src/lib/calc/BuildInputs.svelte`: add the input (`type="number" step="any" bind:value={build.x}`), label and hint with unique ids (`{uid}-...`, compare mode renders two instances).
5. `src/lib/i18n/dict/calc.id.ts` and `calc.en.ts`: label/hint strings.
6. `src/lib/calc/SignalChain.svelte` / `calculator/+page.svelte`: only if the breakdown view must show the new factor.
7. Tests: `damage.test.ts` (numeric expectation), `share.test.ts` (round-trip in the `full` build plus default omission).

## Mistakes seen as risks

- Storing a fraction in `BuildState` (it holds percent).
- Choosing a share key that collides with existing ones: `lv st cr cd mv sl fd eb tb gb cb amp sp elv res dr di rs sc el dt e c s h w pmv r wt m a. b.`.
- Mutating user input to apply weapon effects: contributions are added in `toDamageInput`, never written back.

## Verify

```sh
bun run test
bun run check
```

Then in `bun run dev`: change the field, confirm the URL query updates after ~300 ms and a reload restores it.
