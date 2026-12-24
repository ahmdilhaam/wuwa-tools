<script lang="ts">
	// Last-resort error page: renders without the [[lang=lang]] layout, so a crash in that layout
	// (or an unmatched URL before hydration) still gets styled output instead of the bare default.
	import ErrorView from '#lib/ui/ErrorView.svelte';
	import '@fontsource-variable/onest/wght.css';
	import '@fontsource-variable/unbounded/wght.css';
	import '../app.css';
</script>

<main>
	<ErrorView />
</main>

<style>
	main {
		padding: 4rem 1rem;
	}
</style>
