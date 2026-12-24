<script lang="ts">
	import { page } from '$app/state';
	import { localize, t } from '#lib/i18n/index.svelte.ts';

	const status = $derived(page.status);
	const notFound = $derived(status === 404);
</script>

<svelte:head>
	<title>{t('layout.error.pageTitle', { status })}</title>
</svelte:head>

<section class="error panel-cut" aria-labelledby="error-title">
	<p class="code" aria-hidden="true">{status}</p>
	<svg class="signal" viewBox="0 0 120 20" aria-hidden="true">
		<path d="M0 10 H44 L50 2 L57 18 L63 10 H120" />
	</svg>
	<h1 id="error-title">
		{t(notFound ? 'layout.error.notFoundTitle' : 'layout.error.title')}
	</h1>
	<p class="text">{t(notFound ? 'layout.error.notFoundText' : 'layout.error.text')}</p>
	<div class="actions">
		<a class="btn btn-primary" href={localize('/')}>{t('layout.error.home')}</a>
		{#if notFound}
			<a class="btn" href={localize('/calculator/')}>{t('layout.nav.calculator')}</a>
			<a class="btn" href={localize('/characters/')}>{t('layout.nav.characters')}</a>
		{:else}
			<button class="btn" type="button" onclick={() => location.reload()}>
				{t('layout.error.reload')}
			</button>
		{/if}
	</div>
</section>

<style>
	.error {
		max-width: 34rem;
		margin: 3rem auto;
		padding: 2.25rem 1.75rem 2rem;
	}
	.code {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(4rem, 16vw, 6.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.04em;
		color: var(--gold);
	}
	.signal {
		display: block;
		width: 7.5rem;
		height: 1.25rem;
		margin: 0.75rem 0 1.25rem;
		fill: none;
		stroke: var(--text-faint);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	h1 {
		font-size: var(--fs-xl);
	}
	.text {
		color: var(--text-muted);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 1.5rem;
	}
	.actions button {
		cursor: pointer;
	}
</style>
