import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
	{
		ignores: [
			'build/',
			'.svelte-kit/',
			'.cache/',
			'node_modules/',
			'static/',
			'reference/',
			'playwright-report/',
			'test-results/',
			'src/lib/data/game/'
		]
	},
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } }
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: { parserOptions: { parser: ts.parser } }
	},
	{
		// Internal links go through localize(); the site has no base path, so resolve() adds nothing.
		rules: { 'svelte/no-navigation-without-resolve': 'off' }
	},
	{
		// Sync scripts parse untyped third-party JSON.
		files: ['scripts/**/*.ts'],
		rules: { '@typescript-eslint/no-explicit-any': 'off' }
	}
);
