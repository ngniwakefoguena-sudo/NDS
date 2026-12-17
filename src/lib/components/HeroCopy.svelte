<script lang="ts">
	import { onMount } from 'svelte';

	/* Texte d'ouverture. Le mot qui change tourne sur un prisme en 3D. */
	let { key, a, words, b, text, sr, primary, secondary, trust }: {
		key: string; a: string; words: string[]; b: string; text: string; sr: string;
		primary: { href: string; label: string }; secondary: { href: string; label: string }; trust: string;
	} = $props();

	let i = $state(0);
	let prev = $state(-1);
	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => { prev = i; i = (i + 1) % words.length; }, 2600);
		return () => clearInterval(t);
	});
</script>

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

<style>
	h1 { font-size: clamp(2.65rem, 5.5vw, 5.2rem); font-weight: 750; line-height: 1; letter-spacing: -0.01em; margin: 0; }
	.key { display: block; font-family: 'Instrument Sans', sans-serif; font-size: 1.08rem; font-weight: 650; line-height: 1.35; letter-spacing: 0; color: rgb(var(--lime)); margin-bottom: 0.9rem; }
	.l { display: block; }
	.face::before { content: attr(data-w); }
	.roll { display: grid; width: max-content; max-width: 100%; perspective: 700px; margin: 0.08em 0 0.1em; }
	.face {
		grid-area: 1 / 1; justify-self: start; white-space: nowrap; padding: 0.04em 0.18em 0.08em;
		background: rgb(var(--lime)); color: rgb(var(--night)); border-radius: 12px 0; corner-shape: bevel; box-shadow: 0 0 44px rgb(var(--lime) / 0.45);
		transform-origin: 50% 50% -0.55em; transform: rotateX(-92deg); opacity: 0; backface-visibility: hidden;
	}
	.face.now { transform: none; opacity: 1; transition: transform 0.75s cubic-bezier(0.3, 1.25, 0.4, 1), opacity 0.1s; }
	.face.gone { transform: rotateX(92deg); opacity: 0; transition: transform 0.6s cubic-bezier(0.5, 0, 0.3, 1), opacity 0.2s 0.15s; }
	.lead { font-size: 1.08rem; line-height: 1.55; max-width: 33rem; margin: 1.3rem 0 1.6rem; }
	.go { display: flex; flex-wrap: wrap; gap: 0.8rem; }
	.trust { margin: 1.6rem 0 0; font-weight: 600; font-size: 0.95rem; }
	@media (max-width: 480px) { .go .b { flex: 1 1 100%; } }
</style>
