<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';
	import { mountVoxels, type VoxelScene } from '$lib/utils/voxels';

	/*
	 * Scène d'ouverture : le monogramme NDS en cubes se démonte et se reconstruit
	 * en site, téléphone, chat… à mesure que l'on fait défiler les services.
	 */
	type Item = { title: string; text: string; href: string; tags?: string[] };
	let { items, cta, hero }: { items: Item[]; cta: string; hero: Snippet } = $props();

	const looks = [
		{ shape: 'site', tone: 'tech' },
		{ shape: 'phone', tone: 'tech' },
		{ shape: 'chat', tone: 'tech' },
		{ shape: 'nodes', tone: 'neon' },
		{ shape: 'bars', tone: 'neon' },
		{ shape: 'funnel', tone: 'neon' }
	];
	const first = { shape: 'nds', tone: 'neon' };
	const look = (i: number) => (i === 0 ? first : looks[(i - 1) % looks.length]);
	const sideOf = (i: number, wide: boolean) => (wide ? (i % 2 ? -1 : 1) : 0);

	let canvas: HTMLCanvasElement;
	let root: HTMLElement;
	let active = $state(0);
	let wide = $state(true);
	let scene: VoxelScene | null = $state.raw(null);

	onMount(() => {
		let dead = false;
		const mq = window.matchMedia('(min-width: 900px)');
		const size = () => (wide = mq.matches);
		size();
		mq.addEventListener('change', size);

		const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
		let io: IntersectionObserver;
		const watch = () => {
			io?.disconnect();
			io = new IntersectionObserver(
				(es) => es.forEach((e) => e.isIntersecting && (active = Number((e.target as HTMLElement).dataset.step))),
				{ rootMargin: mq.matches ? '-50% 0px -50% 0px' : '-68% 0px -32% 0px' }
			);
			steps.forEach((s) => io.observe(s));
		};
		watch();
		mq.addEventListener('change', watch);

		const start = () => {
			if (dead) return;
			mountVoxels(canvas, { ...look(active), side: sideOf(active, mq.matches) }).then((s) => (dead ? s?.destroy() : (scene = s)));
		};
		// Le texte s'affiche d'abord, la 3D arrive juste après
		if (document.readyState === 'complete') start();
		else window.addEventListener('load', start, { once: true });

		return () => {
			dead = true;
			window.removeEventListener('load', start);
			mq.removeEventListener('change', size);
			mq.removeEventListener('change', watch);
			io.disconnect();
			scene?.destroy();
		};
	});

	let shown = 0;
	$effect(() => {
		const i = active, l = look(i), side = sideOf(i, wide);
		if (!scene) { shown = i; return; }
		if (i !== shown) scene.setShape(l.shape, l.tone);
		scene.setSide(side);
		shown = i;
	});
</script>

<div class="stage" bind:this={root}>
	<div class="view"><canvas bind:this={canvas} aria-hidden="true" onclick={() => scene?.burst()}></canvas></div>

	<div class="steps">
		<section class="step hero" data-step="0">
			<div class="in"><div class="col">{@render hero()}</div></div>
		</section>
		{#each items as it, i (it.href)}
			<section class="step" data-step={i + 1} class:right={i % 2 === 0}>
				<div class="in">
					<div class="col" class:off={active !== i + 1}>
						<h2>{it.title}</h2>
						<p>{it.text}</p>
						{#if it.tags?.length}<ul>{#each it.tags as t}<li>{t}</li>{/each}</ul>{/if}
						<a class="b" href={it.href} aria-label="{cta} : {it.title}">{cta}</a>
					</div>
				</div>
			</section>
		{/each}
	</div>
</div>

<style>
	.stage { --g: rgb(var(--night)); position: relative; background: var(--g); color: #f2f5ec; }

	.view { position: sticky; top: 0; height: 46svh; z-index: 2; background: var(--g); padding-top: 100px; }
	canvas { display: block; width: 100%; height: 100%; opacity: 0; transition: opacity 0.5s; }
	canvas:global(.on) { opacity: 1; }

	.in { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; width: 100%; }
	.step { min-height: 78svh; padding: 1.5rem 0 4rem; }
	.hero { min-height: 54svh; padding-bottom: 5rem; }
	h2 { font-size: clamp(2.2rem, 4.6vw, 4rem); font-weight: 750; line-height: 1; letter-spacing: -0.01em; margin: 0; }
	p { font-size: 1.08rem; line-height: 1.55; margin: 1.1rem 0 1.6rem; max-width: 32rem; }
	ul { list-style: none; padding: 0; margin: 0 0 1.7rem; display: flex; flex-wrap: wrap; gap: 0.4rem 1.1rem; font-weight: 600; font-size: 0.95rem; color: rgb(var(--lime)); }

	@media (min-width: 900px) {
		.view { height: 100vh; z-index: 0; padding-top: 68px; }
		.steps { position: relative; z-index: 1; margin-top: -100vh; pointer-events: none; }
		.steps :global(a) { pointer-events: auto; }
		.step { min-height: 100vh; display: grid; align-items: center; padding: 104px 0 2rem; }
		.in { padding: 0 2rem; }
		.col { width: 46%; transition: opacity 0.6s, transform 0.8s cubic-bezier(0.2, 0.9, 0.25, 1); transform-origin: 0 50%; }
		.right .col { margin-left: auto; }
		.col.off { opacity: 0; transform: perspective(1000px) rotateY(-38deg) translateZ(-120px); }
		.right .col.off { transform: perspective(1000px) rotateY(38deg) translateZ(-120px); }
		.col.off:focus-within { opacity: 1; transform: none; }
	}
	@media (prefers-reduced-motion: reduce) { .col.off { opacity: 1; transform: none; } }
</style>
