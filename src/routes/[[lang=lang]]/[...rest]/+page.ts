import { error } from '@sveltejs/kit';

// Catches every URL no other route matches, so the 404 page renders inside the site layout in the
// right language. Not prerendered: it is only reached through the `404.html` SPA fallback.
export const prerender = false;

export function load() {
	error(404, 'Not Found');
}
