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
			// Speed Insights script only exists on Vercel; stub it so local and CI preview stay clean.
			await page.route('**/_vercel/speed-insights/**', (route) =>
				route.fulfill({ status: 200, contentType: 'text/javascript', body: '' })
			);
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

for (const [prefix, title, home] of [
	['/', 'Halaman tidak ditemukan', '/'],
	['/en/', 'Page not found', '/en/']
]) {
	test(`${prefix}does-not-exist/ shows the localized 404 page`, async ({ page }) => {
		const res = await page.goto(`${prefix}does-not-exist/`);
		expect(res?.status()).toBe(404);
		await expect(page.locator('h1')).toHaveText(title);
		await expect(page.locator('header nav')).toBeVisible();
		await expect(page.locator('.actions a').first()).toHaveAttribute('href', home);
	});
}
