import type { Dict } from './id.ts';
import { calc_en } from './dict/calc.en.ts';
import { library_en } from './dict/library.en.ts';
import { echo_en } from './dict/echo.en.ts';

// The Dict type turns missing or extra keys into compile errors.
export const en = {
	calc: calc_en,
	library: library_en,
	echo: echo_en,
	layout: {
		skip: 'Skip to content',
		brandLabel: 'WuWa Tools, home',
		navLabel: 'Main navigation',
		language: 'Language',
		nav: {
			calculator: 'Calculator',
			characters: 'Resonators',
			echoSets: 'Echo sets',
			echoScorer: 'Echo scorer',
			weapons: 'Weapons',
			mechanics: 'Mechanics'
		},
		footer: {
			dataFrom: 'Game data from',
			disclaimer: 'Fan project, not affiliated with Kuro Games.'
		},
		error: {
			pageTitle: 'Error {status} — WuWa Tools',
			notFoundTitle: 'Page not found',
			notFoundText: 'The address you opened does not exist or has moved.',
			title: 'Something went wrong',
			text: 'The page failed to load. Try reloading; if it keeps failing, go back home.',
			home: 'Back to home',
			reload: 'Reload'
		}
	},
	characters: {
		count: '{count} resonators'
	},
	home: {
		title: 'Calculate damage, check builds.',
		lede: 'A Wuthering Waves damage calculator, plus a library of resonators, echo sets, weapons, and mechanics.',
		rosterHeading: 'Resonator list',
		searchLabel: 'Search resonators',
		searchPlaceholder: 'Search resonators',
		noResults: 'No resonator named "{query}".',
		calc: {
			title: 'Damage calculator',
			text: 'Pick a resonator and skill, enter the stats from the attributes screen, and see per-hit damage against the enemy you choose.',
			open: 'Open calculator'
		},
		library: {
			title: 'Library',
			echoSets: '{count} Sonata sets with 2pc, 3pc, and 5pc bonuses.',
			weapons: '{count} weapons with ATK, secondary stats, and R1 to R5 passives.',
			mechanics: 'General build rules, forte priorities, and substat roll ranges.'
		},
		updated: 'Game data updated {date}.'
	}
} satisfies Dict;
