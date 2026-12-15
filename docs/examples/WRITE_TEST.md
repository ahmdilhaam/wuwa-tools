# Example: write a unit test (replaces generic "integration test")

No database or services; the equivalent of an integration test here is "real committed data through pure logic". Reference: `src/lib/calc/echoScore.test.ts` (uses real `characters.json` and cross-checks `substatRows`) and `src/lib/calc/weapon.test.ts`.

```ts
import { describe, expect, it } from 'vitest';
import { defaultBuild, toDamageInput } from './build';
import { calculateDamage } from './damage';

describe('my rule', () => {
	it('states the expected behavior', () => {
		const r = calculateDamage(toDamageInput({ ...defaultBuild(), amplifyPct: 20 }));
		expect(r.amplifyMultiplier).toBeCloseTo(1.2);
	});
});
```

## Conventions

- File next to the module: `<module>.test.ts`; scripts tests in `scripts/`.
- Tabs for indentation. Existing test titles are Indonesian; either language is acceptable, stay consistent inside a file.
- Build state with `{ ...defaultBuild(), ...overrides }` (helper `build()` in `share.test.ts`).
- Prefer asserting numbers computed by hand from the formula (see `damage.test.ts` end-to-end block) over snapshotting.
- No network. Do not call `sync-encore.ts` from tests.

## Mistakes

- Asserting values that change on every data sync (enemy counts, weapon names) instead of invariants.
- Testing a Svelte component through logic that should live in `src/lib/calc/*.ts`; move logic out first.

## Verify

```sh
bunx vitest run src/lib/calc/<file>.test.ts
bun run test
```
