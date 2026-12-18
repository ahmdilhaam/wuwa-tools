# Example: error handling and validation

There are no HTTP errors except 404 for unknown character slugs. Patterns in use:

| Situation                      | Pattern                                                                                           | Reference                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Empty/invalid number field     | `num(v)` returns 0; never throw                                                                   | `src/lib/calc/build.ts`                                  |
| Non-finite math result         | `safe()` returns 0                                                                                | `src/lib/calc/damage.ts`                                 |
| Untrusted URL query            | whitelist keys/enums, regex for ids, finite numbers only, ignore the rest                         | `src/lib/calc/share.ts` (`decodeBuild`)                  |
| Unknown route param            | `error(404, dictionary text)` in `load`                                                           | `routes/[[lang=lang]]/characters/[slug]/+page.ts`        |
| Missing lazy data              | return `null`, render fallback/loading label                                                      | `src/lib/calc/skillLoader.ts`, `weaponStore.svelte.ts`   |
| Clipboard failure              | status state `'failed'` with message key `calc.page.copyFailed`                                   | `calculator/+page.svelte`                                |
| Invalid source data in scripts | `fail(msg)` -> `process.exit(1)`; translation placeholder mismatch -> throw listing slug/template | `scripts/sync-encore.ts`, `scripts/apply-weapon-i18n.ts` |
| Weapon effect not applicable   | `EffectResult.reason` carries a dictionary key, translated at render time                         | `src/lib/calc/weapon.ts`                                 |

Rules: user-visible error text goes through the dictionaries; pure modules do not import `t` (they receive a `Translate` function or return keys); there is no logging framework.

Verify: add a test case for invalid input in the relevant `*.test.ts` (`share.test.ts` has an "ignores unknown and invalid params" block) and run `bun run test`.
