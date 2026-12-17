<script lang="ts">
	import { finder, finderText } from '$lib/data/finder';
	import { tilt } from '$lib/actions/motion';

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
				<a href={it.href} use:tilt={7}>
					<span class="name">{it.name}</span>
					<span class="desc">{it.text}</span>
					<span class="foot"><span class="price">{it.price}</span><span class="see" aria-hidden="true">{t.see}</span></span>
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
	.sf { background: rgb(var(--bg)); color: rgb(var(--ink)); padding: 4.5rem 0; overflow: hidden; }
	.in { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; }
	.title { font-family: 'Saira NDS', sans-serif; font-size: clamp(2.2rem, 4.6vw, 3.8rem); font-weight: 750; line-height: 1; margin: 0; }
	.lead { margin: 1rem 0 2rem; max-width: 38rem; font-size: 1.08rem; line-height: 1.55; color: rgb(var(--muted)); }

	.tabs { display: grid; gap: 0.5rem; }
	.tabs button, .jump a {
		font-weight: 650; font-size: 1.02rem; line-height: 1.25; text-align: left; padding: 0.95rem 1.1rem; cursor: pointer;
		border-radius: 12px 0; corner-shape: bevel; border: 2px solid rgb(var(--ink) / 0.28); color: rgb(var(--ink)); background: rgb(var(--surface));
		transition: background 0.25s, color 0.25s, border-color 0.25s, box-shadow 0.25s;
	}
	.tabs button:hover, .jump a:hover { border-color: rgb(var(--lime)); }
	.tabs button[aria-selected='true'] { background: rgb(var(--lime)); color: rgb(var(--night)); border-color: rgb(var(--lime)); box-shadow: 0 0 30px rgb(var(--lime) / 0.35); }

	.panel { display: none; }
	.panel.show { display: block; animation: open 0.55s cubic-bezier(0.2, 0.9, 0.25, 1); transform-origin: 50% 0; }
	@keyframes open { from { opacity: 0; transform: perspective(1200px) rotateX(-16deg) translateY(-14px); } }
	.why { margin: 1.6rem 0 1.2rem; color: rgb(var(--muted)); font-size: 1.02rem; }

	.cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem; }
	.cards a {
		display: flex; flex-direction: column; height: 100%; padding: 1.3rem 1.3rem 1.1rem; border-radius: var(--r);
		background: rgb(var(--surface)); border: 1px solid rgb(var(--ink) / 0.16); transition: border-color 0.25s, box-shadow 0.25s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
	}
	.cards a:hover, .cards a:focus-visible { border-color: rgb(var(--lime)); box-shadow: 0 0 34px rgb(var(--lime) / 0.2); }
	.name { font-family: 'Saira NDS', sans-serif; font-size: 1.55rem; font-weight: 700; line-height: 1.08; }
	.desc { margin: 0.6rem 0 1.2rem; line-height: 1.5; color: rgb(var(--muted)); }
	.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding-top: 0.8rem; border-top: 1px solid rgb(var(--ink) / 0.16); }
	.price { font-weight: 650; color: rgb(var(--accent-2)); }
	.see { font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }

	.unsure { margin: 2.2rem 0 0; font-size: 1.05rem; display: flex; flex-wrap: wrap; gap: 0.5rem 1.4rem; }
	.unsure a { font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }

	.jump { display: grid; gap: 0.5rem; margin-bottom: 1rem; }
	.group { padding: 2.6rem 0 0; scroll-margin-top: 110px; }
	.g-head { margin-bottom: 1.3rem; }
	.g-head h3 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 700; line-height: 1.05; margin: 0; }
	.g-head p { margin: 0.5rem 0 0; color: rgb(var(--muted)); }

	@media (min-width: 640px) { .cards { grid-template-columns: 1fr 1fr; } .tabs, .jump { grid-template-columns: 1fr 1fr; } }
	@media (min-width: 1000px) {
		.sf { padding: 7rem 0; }
		.in { padding: 0 2rem; }
		.tabs, .jump { grid-template-columns: repeat(4, 1fr); }
		.tabs button, .jump a { display: flex; align-items: center; }
		.cards { grid-template-columns: repeat(4, 1fr); }
		.panel { min-height: 17rem; }
	}
</style>
