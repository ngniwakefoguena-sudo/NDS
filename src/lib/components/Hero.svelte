<script lang="ts">
	import { onMount } from 'svelte';

	/* Ouverture du site : grande image, texte par-dessus (ordinateur) ou au-dessus (téléphone). */
	let { key, a, words, b, text, sr, primary, secondary, trust }: {
		key: string; a: string; words: string[]; b: string; text: string; sr: string;
		primary: { href: string; label: string }; secondary: { href: string; label: string }; trust: string;
	} = $props();

	let i = $state(0);
	let prev = $state(-1);
	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => { if (!document.hidden) { prev = i; i = (i + 1) % words.length; } }, 3000);
		return () => clearInterval(t);
	});
	const small = '/images/nds/site-480.webp 480w, /images/nds/site-900.webp 900w, /images/nds/site-1400.webp 1400w';
	const wide = '/images/nds/accueil-1200.webp 1200w, /images/nds/accueil-2000.webp 2000w';
</script>

<svelte:head>
	<link rel="preload" as="image" href="/images/nds/site-900.webp" imagesrcset={small} imagesizes="100vw" media="(max-width: 1199px)" fetchpriority="high" />
	<link rel="preload" as="image" href="/images/nds/accueil-2000.webp" imagesrcset={wide} imagesizes="100vw" media="(min-width: 1200px)" fetchpriority="high" />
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
		<p class="trust">{trust}</p>
	</div>
	<picture>
		<source media="(min-width: 1200px)" srcset={wide} sizes="100vw" width="2000" height="1125" />
		<img src="/images/nds/site-900.webp" srcset={small} sizes="100vw" width="1400" height="1120" alt="" fetchpriority="high" />
	</picture>
</section>

<style>
	.hero { position: relative; background: rgb(var(--night)); color: #f4f6f1; padding-top: 104px; overflow: hidden; }
	.in { position: relative; z-index: 1; max-width: 84rem; margin: 0 auto; padding: 2rem 1.25rem 0; }
	h1 { font-size: clamp(2.2rem, 3.9vw, 4rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.035em; margin: 0; }
	.key { display: block; font-family: 'Instrument Sans', sans-serif; font-size: 1.05rem; font-weight: 650; line-height: 1.35; letter-spacing: 0; color: rgb(var(--lime)); margin-bottom: 1rem; }
	.l { display: block; }
	.face::before { content: attr(data-w); }
	.roll { display: grid; overflow: hidden; color: rgb(var(--lime)); padding-bottom: 0.1em; margin-bottom: -0.1em; }
	.face { grid-area: 1 / 1; white-space: nowrap; transform: translateY(105%); opacity: 0; }
	.face.now { transform: none; opacity: 1; transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.4s; }
	.face.gone { transform: translateY(-105%); transition: transform 0.6s cubic-bezier(0.5, 0, 0.3, 1), opacity 0.4s; }
	.lead { font-size: 1.1rem; line-height: 1.6; max-width: 32rem; margin: 1.4rem 0 1.8rem; color: #d3d7cd; }
	.go { display: flex; flex-wrap: wrap; gap: 0.8rem; }
	.trust { margin: 1.5rem 0 0; font-weight: 600; font-size: 0.95rem; }
	picture { display: block; }
	img { display: block; width: 100%; height: auto; }
	@media (max-width: 480px) { .go .b { flex: 1 1 100%; } }
	@media (max-width: 1199px) { picture { margin-top: 0.5rem; -webkit-mask: linear-gradient(transparent, #000 22%); mask: linear-gradient(transparent, #000 22%); } }
	@media (min-width: 640px) and (max-width: 1199px) { h1 { font-size: 3.4rem; } }
	@media (min-width: 1200px) {
		.hero { min-height: min(100svh, 56vw); display: grid; align-items: center; padding-bottom: 3rem; }
		.in { width: 100%; padding: 2rem; }
		.in > * { max-width: min(30rem, 37vw); }
		h1 { max-width: 46%; }
		picture { position: absolute; inset: 0; }
		picture::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgb(var(--night)) 24%, transparent 46%); }
		img { height: 100%; object-fit: cover; object-position: 88% 50%; }
	}
</style>
