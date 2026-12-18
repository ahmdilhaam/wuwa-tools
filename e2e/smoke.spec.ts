import { expect, test } from '@playwright/test';

const pages = [
	'',
	'calculator/',
	'characters/',
	'echo-sets/',
	'echo-scorer/',
	'weapons/',
	'mechanics/'
];

for (const prefix of ['/', '/en/']) {
	for (const p of pages) {
		const path = prefix + p;
		test(`${path} renders without errors`, async ({ page }) => {
			const errors: string[] = [];
			page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
			page.on('pageerror', (e) => errors.push(e.message));

			const res = await page.goto(path);
			expect(res?.status()).toBe(200);
			await expect(page.locator('h1').first()).toBeVisible();
			await expect(page.locator('html')).toHaveAttribute('lang', prefix === '/en/' ? 'en' : 'id');
			expect(errors).toEqual([]);
		});
	}
}

test('internal nav links keep the /en/ prefix', async ({ page }) => {
	await page.goto('/en/');
	const hrefs = await page
		.locator('header nav a')
		.evaluateAll((as) => as.map((a) => a.getAttribute('href')));
	expect(hrefs.length).toBeGreaterThan(0);
	for (const href of hrefs) expect(href).toMatch(/^\/en\//);
});

test('language switch keeps the current page', async ({ page }) => {
	await page.goto('/calculator/');
	await page.locator('header .lang a[hreflang="en"]').click();
	await expect(page).toHaveURL(/\/en\/calculator\/$/);
	await page.locator('header .lang a[hreflang="id"]').click();
	await expect(page).toHaveURL(/:\d+\/calculator\/$/);
});
