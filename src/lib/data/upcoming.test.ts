import { describe, expect, it } from 'vitest';
import gameCharacters from '#lib/data/game/characters.json';
import gameWeapons from '#lib/data/game/weapons.json';
import buildCharacters from '#lib/data/characters.json';
import upcoming from '#lib/data/upcoming.json';

// Unreleased content must not ship any data (kit, build advice, icon, stats): only name and type are public.
describe('upcoming (unreleased) content', () => {
	// File names only: the lazy loaders are never called, so the JSON is not read.
	const skillFiles = Object.keys(import.meta.glob('./game/skills/*.json')).map((p) =>
		p.slice(p.lastIndexOf('/') + 1)
	);

	it('has no synced character, skill file or build advice', () => {
		for (const { slug } of upcoming.characters) {
			expect(gameCharacters.map((c) => c.slug)).not.toContain(slug);
			expect(buildCharacters.map((c) => c.slug)).not.toContain(slug);
			expect(skillFiles).not.toContain(`${slug}.json`);
		}
	});

	it('has no synced weapon', () => {
		for (const w of upcoming.weapons) expect(gameWeapons.map((g) => g.id)).not.toContain(w.id);
	});

	it('is not mentioned in the build advice of other characters', () => {
		const text = JSON.stringify(buildCharacters).toLowerCase();
		for (const c of upcoming.characters) expect(text).not.toContain(c.name.toLowerCase());
	});
});
