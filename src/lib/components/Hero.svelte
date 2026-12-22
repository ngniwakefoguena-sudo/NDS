<script lang="ts">
	import { onMount } from 'svelte';
	import { anim } from '$lib/anim.svelte';
	import Stage from './Stage.svelte';
	import { GOOGLE_FICHE } from '$lib/data/avis';

	/* Ouverture du site : grande image, texte par-dessus (ordinateur) ou au-dessus (téléphone). */
	let { key, a, words, b, text, sr, primary, secondary, trust }: {
		key: string; a: string; words: string[]; b: string; text: string; sr: string;
		primary: { href: string; label: string }; secondary: { href: string; label: string }; trust: string;
	} = $props();

	let i = $state(0);
	let prev = $state(-1);
	onMount(() => {
		const t = setInterval(() => { if (anim.on && !document.hidden) { prev = i; i = (i + 1) % words.length; } }, 3000);
		return () => clearInterval(t);
	});
	const en = $derived(!trust.startsWith('Noté'));
	const set = [480, 900, 1200].map((w) => `/3d/p/accueil-${w}.webp ${w}w`).join(', ');
	const sizes = '(min-width: 1200px) 56vw, 66vw';
</script>

<svelte:head>
	<link rel="preload" as="image" href="/3d/p/accueil-900.webp" imagesrcset={set} imagesizes={sizes} fetchpriority="high" />
</svelte:head>

<section class="hero">
	<div class="in">
		<h1>
			<span class="key">{key}</span>
			<span class="l">{a}</span>
			<span class="sr-only">{sr}</span>
			<span class="roll" aria-hidden="true">
				{#each words as w, k}<span class="face" class:now={k === i} class:gone={k === prev} data-w={w}></span>{/each}
			</span>
			<span class="l">{b}</span>
		</h1>
		<p class="lead">{text}</p>
		<div class="go">
			<a class="b" href={primary.href}>{primary.label}</a>
			<a class="b line" href={secondary.href}>{secondary.label}</a>
		</div>
		<p class="trust"><a href={GOOGLE_FICHE} target="_blank" rel="noopener">{trust}</a></p>
	</div>
	<div class="show"><Stage name="accueil" {sizes} eager {en} /></div>
</section>

<style>
	.hero { position: relative; background: rgb(var(--night)); color: #f4f6f1; padding-top: 104px; overflow: hidden; }
	.in { position: relative; z-index: 1; max-width: 84rem; margin: 0 auto; padding: 2rem 1.25rem 0; }
	h1 { font-size: clamp(1.7rem, 2.6vw, 2.6rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.035em; margin: 0; }
	.key { display: block; font-family: 'Instrument Sans', sans-serif; font-size: 1rem; font-weight: 650; line-height: 1.35; letter-spacing: 0; color: rgb(var(--lime)); margin-bottom: 1rem; }
	.l { display: block; }
	.face::before { content: attr(data-w); }
	.roll { display: grid; overflow: hidden; color: rgb(var(--lime)); padding-bottom: 0.1em; margin-bottom: -0.1em; }
	.face { grid-area: 1 / 1; white-space: nowrap; transform: translateY(105%); opacity: 0; }
	.face.now { transform: none; opacity: 1; transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s; }
	.face.gone { transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.5, 0, 0.3, 1), opacity 0.4s; }
	.lead { font-size: 1rem; line-height: 1.6; max-width: 32rem; margin: 1.4rem 0 1.8rem; color: #d3d7cd; }
	.go { display: flex; flex-wrap: wrap; gap: 0.8rem; }
	.trust { margin: 1.5rem 0 0; font-weight: 600; font-size: 0.95rem; }
	.trust a { color: inherit; text-decoration: underline; text-decoration-color: rgb(var(--lime)); text-underline-offset: 4px; }
	.show { aspect-ratio: 5 / 4; width: 100%; max-width: 46rem; margin: 0.5rem auto 0; }
	@media (max-width: 480px) { .go .b { flex: 1 1 100%; } }
	@media (min-width: 640px) and (max-width: 1199px) { h1 { font-size: 2.3rem; } }
	@media (min-width: 1200px) {
		.hero { min-height: min(100svh, 56vw); display: grid; align-items: center; padding-bottom: 2rem; }
		.in { width: 100%; padding: 2rem; pointer-events: none; }
		.in > * { max-width: min(30rem, 37vw); pointer-events: auto; }
		h1 { max-width: 46%; }
		.show { position: absolute; right: max(0rem, calc(50vw - 50rem)); top: calc(50% + 52px); transform: translateY(-50%); width: min(56vw, calc((100svh - 104px) * 1.25)); max-width: none; margin: 0; }
	}
</style>
