import { expect, test } from '@playwright/test';

test('calculator state survives a share link round trip', async ({ page, browser }) => {
	await page.goto('/en/calculator/');
	const hero = page.locator('.hero').first();
	const crit = page.getByLabel(/Crit Rate \(%\)/).first();

	const before = await hero.textContent();
	await crit.fill('55');
	await expect(hero).not.toHaveText(before ?? '');
	const changed = await hero.textContent();

	// URL is rewritten (debounced) with the shared state.
	await expect(page).toHaveURL(/\?.*cr=55/);
	const shared = page.url();

	const fresh = await (await browser.newContext()).newPage();
	await fresh.goto(shared);
	await expect(fresh.getByLabel(/Crit Rate \(%\)/).first()).toHaveValue('55');
	await expect(fresh.locator('.hero').first()).toHaveText(changed ?? '');
	await fresh.context().close();
});

test('compare mode is restored from the link', async ({ page }) => {
	await page.goto('/en/calculator/?m=cmp');
	await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
	await expect(page.locator('.hero')).toHaveCount(2);
});
