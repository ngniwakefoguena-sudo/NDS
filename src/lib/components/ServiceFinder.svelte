<script lang="ts">
	import { finder, finderText } from '$lib/data/finder';
	import { tilt } from '$lib/actions/motion';
	import Stage from './Stage.svelte';

	/*
	 * Choix du service par objectif. Tous les services restent dans la page (liens lus par Google) ;
	 * « compact » n'en montre qu'un groupe à la fois, « complet » les montre tous.
	 */
	let { lang = 'fr', full = false, heading = 'h2' }: { lang?: 'fr' | 'en'; full?: boolean; heading?: 'h2' | 'h3' } = $props();
	const groups = $derived(finder[lang]);
	const t = $derived(finderText[lang]);
	let sel = $state(0);

	function keys(e: KeyboardEvent) {
		const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
		if (!d) return;
		e.preventDefault();
		sel = (sel + d + groups.length) % groups.length;
		(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role=tab]')[sel].focus();
	}
</script>

{#snippet cards(items: (typeof groups)[0]['items'])}
	<ul class="cards">
		{#each items as it (it.href)}
			<li>
				<a href={it.href} use:tilt={5}>
					<span class="pic"><Stage name={it.image} touch={false} sizes="(min-width: 1000px) 24vw, (min-width: 640px) 46vw, 92vw" /></span>
					<span class="body">
						<span class="name">{it.name}</span>
						<span class="desc">{it.text}</span>
						<span class="foot"><span class="price">{it.price}</span><span class="see" aria-hidden="true">{t.see}</span></span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<section class="sf" class:full id="services" aria-labelledby="sf-title">
	<div class="in">
		<svelte:element this={heading} id="sf-title" class="title">{t.title}</svelte:element>
		<p class="lead">{t.text}</p>

		{#if full}
			<nav class="jump" aria-label={t.title}>
				{#each groups as g}<a href="#{g.id}">{g.goal}</a>{/each}
			</nav>
			{#each groups as g (g.id)}
				<div class="group" id={g.id}>
					<div class="g-head"><h3>{g.goal}</h3><p>{g.text}</p></div>
					{@render cards(g.items)}
				</div>
			{/each}
		{:else}
			<div class="tabs" role="tablist" aria-label={t.title} tabindex="-1" onkeydown={keys}>
				{#each groups as g, i (g.id)}
					<button type="button" role="tab" id="tab-{g.id}" aria-controls="pan-{g.id}" aria-selected={sel === i} tabindex={sel === i ? 0 : -1} onclick={() => (sel = i)}>{g.goal}</button>
				{/each}
			</div>
			{#each groups as g, i (g.id)}
				<div role="tabpanel" id="pan-{g.id}" aria-labelledby="tab-{g.id}" class="panel" class:show={sel === i}>
					<p class="why">{g.text}</p>
					{@render cards(g.items)}
				</div>
			{/each}
		{/if}

		<p class="unsure">{t.unsure} <a href={t.helpHref}>{t.help}</a> <a href={t.callHref}>{t.call}</a></p>
	</div>
</section>

<style>
	.sf { background: rgb(var(--bg)); color: rgb(var(--ink)); padding: 4.5rem 0; }
	.in { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; }
	.title { font-family: 'Sora', sans-serif; font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; letter-spacing: -0.03em; line-height: 1.1; margin: 0; }
	.lead { margin: 1rem 0 2rem; max-width: 38rem; font-size: 1rem; line-height: 1.6; color: rgb(var(--muted)); }

	.tabs, .jump { display: grid; gap: 0.6rem; }
	.tabs button, .jump a {
		font-weight: 650; font-size: 1rem; line-height: 1.25; text-align: left; padding: 1rem 1.3rem; border-radius: 999px; cursor: pointer;
		color: rgb(var(--ink)); background: rgb(var(--ink) / 0.07); transition: background 0.25s, color 0.25s;
	}
	.tabs button:hover, .jump a:hover { background: rgb(var(--ink) / 0.14); }
	.tabs button[aria-selected='true'] { background: rgb(var(--lime)); color: rgb(var(--night)); }

	.panel { display: none; }
	.panel.show { display: block; animation: open 0.5s cubic-bezier(0.2, 0.8, 0.2, 1); }
	@keyframes open { from { opacity: 0; transform: translateY(18px); } }
	.why { margin: 1.8rem 0 1.2rem; color: rgb(var(--muted)); font-size: 1rem; }

	.cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.1rem; }
	.cards a { display: flex; flex-direction: column; height: 100%; border-radius: 26px; overflow: hidden; background: rgb(var(--surface)); }
	.pic { display: block; aspect-ratio: 5 / 4; overflow: hidden; background: #0b0c0b; }
	.pic :global(img) { transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1); }
	.cards a:hover .pic :global(img) { transform: scale(1.06); }
	.body { display: flex; flex-direction: column; flex: 1; padding: 1.3rem 1.4rem 1.2rem; }
	.name { font-family: 'Sora', sans-serif; font-size: 1.3rem; font-weight: 650; letter-spacing: -0.02em; line-height: 1.2; }
	.desc { margin: 0.55rem 0 1.2rem; line-height: 1.5; color: rgb(var(--muted)); }
	.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
	.price { font-weight: 650; }
	.see { font-weight: 650; padding: 0.45rem 1.05rem; border-radius: 999px; background: rgb(var(--lime)); color: rgb(var(--night)); }

	.unsure { margin: 2.4rem 0 0; font-size: 1rem; display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; }
	.unsure a { font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
	.group { padding: 3.2rem 0 0; scroll-margin-top: 100px; }
	.g-head { margin-bottom: 1.4rem; }
	.g-head h3 { font-size: clamp(1.3rem, 1.9vw, 1.7rem); font-weight: 650; letter-spacing: -0.02em; line-height: 1.15; margin: 0; }
	.g-head p { margin: 0.5rem 0 0; color: rgb(var(--muted)); }

	@media (min-width: 640px) { .cards { grid-template-columns: 1fr 1fr; } .tabs, .jump { display: flex; flex-wrap: wrap; } }
	@media (min-width: 1000px) {
		.sf { padding: 7rem 0; }
		.in { padding: 0 2rem; }
		.cards { grid-template-columns: repeat(4, 1fr); }
		/* Deux services seulement : cartes plus larges */
		.cards:has(> li:nth-child(2):last-child) { grid-template-columns: 1fr 1fr; }
		.cards:has(> li:nth-child(2):last-child) .pic { aspect-ratio: 2 / 1; }
	}
</style>
