<script lang="ts">
	import { parcours } from '$lib/data/parcours';
	import { anim } from '$lib/anim.svelte';
	import type { VisualName } from '$lib/data/images';
	import Stage from './Stage.svelte';

	/* Accueil : une seule scène 3D, quatre moments. Elle avance toute seule tant que le visiteur n'a rien touché. */
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const t = $derived(parcours[lang]);
	const EVERY = 7000;
	let step = $state(0);
	let auto = $state(true); // s'arrête dès que le visiteur choisit
	let seen = $state(false);
	let root: HTMLElement;
	const playing = $derived(auto && seen && anim.on);
	const image = $derived(`3d-parcours-${lang === 'en' ? 'en-' : ''}${step + 1}` as VisualName);

	$effect(() => {
		const io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting), { threshold: 0.35 });
		io.observe(root);
		return () => io.disconnect();
	});
	$effect(() => {
		if (!playing) return;
		const id = setTimeout(() => (step = (step + 1) % 4), EVERY);
		void step;
		return () => clearTimeout(id);
	});
	function pick(i: number) { auto = false; step = i; }
</script>

<section class="pa" aria-labelledby="parcours-title" bind:this={root}>
	<div class="in">
		<div class="head">
			<h2 id="parcours-title">{t.title}</h2>
			<p>{t.text}</p>
		</div>
		<div class="stage3d"><Stage name={image} scene="3d-parcours" {step} en={lang === 'en'} sizes="(min-width: 1000px) 50vw, 70vw" /></div>
		<div class="side">
			<div class="times" role="group" aria-label={t.pick}>
				{#each t.items as m, i (m.time)}
					<button type="button" aria-pressed={step === i} class:past={i < step} onclick={() => pick(i)}>
						{m.time}<span class="sr-only"> : {m.title}</span>
						<span class="bar" aria-hidden="true">{#if step === i}<i class:run={playing} style="animation-duration: {EVERY}ms"></i>{/if}</span>
					</button>
				{/each}
			</div>
			<div class="texts">
				{#each t.items as m, i (m.time)}
					<article class:on={step === i} inert={step !== i}>
						<h3>{m.title}</h3>
						<p>{m.text}</p>
						<a class="b" href={m.href}>{m.cta}</a>
					</article>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.pa { background: rgb(var(--night)); color: #f4f6f1; padding: 4.5rem 0; overflow: hidden; }
	.in { max-width: 84rem; margin: 0 auto; display: grid; }
	.head, .side { padding: 0 1.25rem; min-width: 0; }
	h2 { font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; line-height: 1.12; letter-spacing: -0.03em; margin: 0; text-wrap: balance; }
	.head p { margin: 1rem 0 0; max-width: 34rem; line-height: 1.6; color: #c3c9bd; }
	.stage3d { aspect-ratio: 1.18; max-height: 70vh; width: 100%; margin: 0.6rem 0 0.4rem; }

	.times { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; }
	.times button { padding: 0.7rem 0 0; text-align: left; font-weight: 650; font-size: 1rem; white-space: nowrap; color: #a9b0a3; cursor: pointer; transition: color 0.3s; }
	.times button[aria-pressed='true'] { color: rgb(var(--lime)); }
	.times button:hover { color: #fff; }
	.bar { display: block; height: 4px; margin: 0.6rem 0 0.7rem; border-radius: 4px; overflow: hidden; background: rgb(255 255 255 / 0.18); }
	.past .bar { background: rgb(var(--lime) / 0.6); }
	.bar i { display: block; height: 100%; background: rgb(var(--lime)); transform-origin: left; }
	.bar i.run { animation: fill linear both; }
	@keyframes fill { from { transform: scaleX(0); } }

	/* Les quatre textes occupent la même case : la page ne bouge pas quand on change de moment */
	.texts { display: grid; margin-top: 1.1rem; }
	article { grid-area: 1 / 1; display: flex; flex-direction: column; align-items: flex-start; opacity: 0; visibility: hidden; transform: translateY(14px); transition: opacity 0.25s, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s 0.25s; }
	article.on { opacity: 1; visibility: visible; transform: none; transition-delay: 0.2s, 0.2s, 0s; }
	h3 { font-size: 1.3rem; font-weight: 650; letter-spacing: -0.02em; line-height: 1.2; margin: 0; text-wrap: balance; }
	article p { margin: 0.8rem 0 1.4rem; line-height: 1.6; color: #d5dacf; max-width: 32rem; }

	@media (min-width: 1000px) {
		.pa { padding: 5.5rem 0; }
		.in { grid-template-columns: 1.15fr 1fr; grid-template-rows: auto 1fr; column-gap: 3rem; padding: 0 2rem; align-items: start; }
		.head, .side { padding: 0; }
		.stage3d { grid-row: 1 / 3; aspect-ratio: 5 / 4; max-height: none; margin: 0; align-self: center; }
		.head { grid-column: 2; padding-top: 2.5rem; }
		.side { grid-column: 2; margin-top: 2.4rem; }
	}
</style>
