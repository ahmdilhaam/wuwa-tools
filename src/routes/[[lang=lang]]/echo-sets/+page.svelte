<script lang="ts">
	import sonataSets from '#lib/data/game/sonata-sets.json';
	import echoData from '#lib/data/game/echoes.json';
	import type { GameEcho, SonataSet } from '#lib/data/game/types.ts';
	import { echoSets, comboNotes } from '#lib/data/echo-sets.ts';
	import { normalizeName } from '#lib/data/merged.ts';
	import { gameText, t } from '#lib/i18n/index.svelte.ts';

	// In-game names differ from the hand-written notes: reconcile them via aliases.
	const aliases: Record<string, string> = {
		reelsofsplicedmemories: 'reelofsplicedmemories'
	};
	const key = (name: string) => {
		const n = normalizeName(name);
		return aliases[n] ?? n;
	};

	const notesByKey = new Map(echoSets.map((s) => [key(s.name), s]));

	// Echoes per set. One name can have several ids (variants); show it only once.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity -- built once at setup, never mutated afterwards
	const echoesBySet = new Map<number, { name: string; icon: string }[]>();
	for (const e of echoData as GameEcho[]) {
		for (const id of e.setIds) {
			const list = echoesBySet.get(id) ?? [];
			if (!list.some((x) => x.name === e.name)) list.push({ name: e.name, icon: e.icon });
			echoesBySet.set(id, list);
		}
	}

	const rows = (sonataSets as SonataSet[]).map((s) => {
		const hand = notesByKey.get(key(s.name));
		return {
			id: s.id,
			name: s.name,
			icon: s.icon,
			abbrev: hand?.abbrev ?? [],
			note: hand?.note,
			forCharacter: hand?.forCharacter,
			// Sorted by piece count; 3pc sets have no 2pc/5pc bonus.
			bonuses: [...s.bonuses]
				.sort((a, b) => a.pieces - b.pieces)
				.map((b) => ({ pieces: b.pieces, text: b.text.en })),
			echoes: echoesBySet.get(s.id) ?? []
		};
	});

	let query = $state('');
	const q = $derived(query.trim().toLowerCase());
	const echoHit = (name: string) => q !== '' && name.toLowerCase().includes(q);
	const filtered = $derived(
		rows.filter(
			(r) =>
				q === '' ||
				r.name.toLowerCase().includes(q) ||
				r.abbrev.some((a) => a.toLowerCase().includes(q)) ||
				r.echoes.some((e) => echoHit(e.name))
		)
	);
</script>

<svelte:head>
	<title>{t('library.pageTitle', { name: t('library.echoSets.title') })}</title>
</svelte:head>

<div class="page-head">
	<h1>{t('library.echoSets.title')}</h1>
	<p>{t('library.echoSets.intro', { count: rows.length })}</p>
</div>

<div class="filters">
	<label>
		<span class="visually-hidden">{t('library.echoSets.searchLabel')}</span>
		<input type="search" placeholder={t('library.echoSets.searchPlaceholder')} bind:value={query} />
	</label>
	<span class="muted count">{t('library.echoSets.count', { count: filtered.length })}</span>
</div>

<div class="table-wrap">
	<table>
		<thead>
			<tr>
				<th>{t('library.echoSets.set')}</th>
				<th>{t('library.echoSets.abbreviation')}</th>
				<th>{t('library.echoSets.echoes')}</th>
				<th>{t('library.echoSets.bonus')}</th>
			</tr>
		</thead>
		<tbody>
			{#each filtered as r (r.id)}
				<tr>
					<td class="name">
						<span class="nm">
							{#if r.icon}<img src={r.icon} alt="" loading="lazy" width="28" height="28" />{/if}
							<strong>{r.name}</strong>
						</span>
						{#if r.note}<div class="muted small">{gameText(r.note)}</div>{/if}
					</td>
					<td class="muted">{r.abbrev.join(', ') || '—'}</td>
					<td class="echoes">
						<!-- Opens automatically if the search matches one of the echoes in this set -->
						<details open={r.echoes.some((e) => echoHit(e.name))}>
							<summary>{t('library.echoSets.echoCount', { count: r.echoes.length })}</summary>
							<ul>
								{#each r.echoes as e (e.name)}
									<li class:hit={echoHit(e.name)}>
										{#if e.icon}<img
												src={e.icon}
												alt=""
												loading="lazy"
												width="24"
												height="24"
											/>{/if}
										<span>{e.name}</span>
									</li>
								{/each}
							</ul>
						</details>
					</td>
					<td class="txt">
						<dl class="bonuses">
							{#each r.bonuses as b (b.pieces)}
								<div>
									<dt>{b.pieces}pc</dt>
									<dd>{b.text}</dd>
								</div>
							{/each}
						</dl>
					</td>
				</tr>
			{:else}
				<tr><td colspan="4" class="muted">{t('library.echoSets.empty')}</td></tr>
			{/each}
		</tbody>
	</table>
</div>

<section class="combo">
	<h2>{t('library.echoSets.comboHeading')}</h2>
	<ul>
		{#each comboNotes as n (n.en)}<li>{gameText(n)}</li>{/each}
	</ul>
</section>

<style>
	.filters {
		display: flex;
		align-items: center;
		gap: 1rem;
		margin-bottom: 1rem;
	}
	.filters label {
		flex: 0 1 22rem;
	}
	.count {
		font-size: var(--fs-sm);
	}
	.nm {
		display: flex;
		gap: 0.6rem;
		align-items: center;
		min-width: 11rem;
	}
	.nm img {
		border-radius: var(--radius-sm);
		flex: none;
	}
	.name {
		min-width: 12rem;
	}
	.txt {
		min-width: 22rem;
	}
	.echoes {
		min-width: 13rem;
	}
	.echoes summary {
		cursor: pointer;
		font-size: var(--fs-sm);
		white-space: nowrap;
	}
	.echoes ul {
		list-style: none;
		margin: 0.5rem 0 0;
		padding: 0;
		display: grid;
		gap: 0.3rem;
	}
	.echoes li {
		display: flex;
		gap: 0.45rem;
		align-items: center;
		font-size: var(--fs-sm);
		border-radius: var(--radius-sm);
	}
	.echoes li img {
		border-radius: var(--radius-sm);
		flex: none;
	}
	.echoes li.hit {
		color: var(--gold);
		font-weight: 600;
	}
	.bonuses {
		display: grid;
		gap: 0.45rem;
		margin: 0;
		max-width: 68ch;
	}
	.bonuses div {
		display: grid;
		grid-template-columns: 2.6rem 1fr;
		gap: 0.5rem;
	}
	.bonuses dt {
		font-weight: 600;
		color: var(--gold);
	}
	.bonuses dd {
		margin: 0;
	}
	.small {
		font-size: var(--fs-xs);
		margin-top: 0.25rem;
		max-width: 40ch;
	}
	.combo {
		margin-top: 2.5rem;
		max-width: 72ch;
	}
	.combo ul {
		margin: 0;
		padding-left: 1.2rem;
	}
	.combo li {
		margin: 0.3rem 0;
	}
</style>
