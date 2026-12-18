<script lang="ts">
	import { onMount } from 'svelte';
	import type { VisualName } from '$lib/data/images';
	import { ENGINE, scenes3d } from '$lib/data/scenes3d';
	import { anim } from '$lib/anim.svelte';
	import Pic from './Pic.svelte';

	/* Scène 3D animée. L'image s'affiche tout de suite ; le moteur 3D se charge ensuite et prend le relais, sans saut.
	   scene et step : une même scène 3D qui change d'état (accueil) ; name est alors l'image fixe de cet état.
	   touch : on peut faire tourner la scène au doigt ou à la souris. */
	let { name, sizes = '100vw', eager = false, touch = true, en = false, scene: sceneName, step = 0 }: { name: VisualName; sizes?: string; eager?: boolean; touch?: boolean; en?: boolean; scene?: string; step?: number } = $props();
	let canvas: HTMLCanvasElement | undefined = $state();
	let ready = $state(false);
	let failed = $state(false);
	let scene: { setAuto(v: boolean): void; setStep(n: number): void; destroy(): void } | undefined;
	const has = $derived(name in scenes3d);

	/** Vraie carte graphique disponible ? Sinon la 3D en direct bloquerait la page : on garde l'image, animée en CSS. */
	const gpu = () => {
		try {
			if (localStorage.getItem('nds-3d') === 'force') return true; // pour les tests
			const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
			if (!gl) return false;
			const info = gl.getExtension('WEBGL_debug_renderer_info');
			const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
			gl.getExtension('WEBGL_lose_context')?.loseContext();
			return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
		} catch { return false; }
	};

	onMount(() => {
		if (!has) return;
		let gone = false;
		const start = async () => {
			if (!gpu()) { failed = true; return; }
			try {
				const { mount } = await import(/* @vite-ignore */ new URL(ENGINE, location.origin).href);
				await document.fonts?.load('650 20px Sora').catch(() => {});
				if (gone || !canvas) return;
				scene = mount(canvas, sceneName ?? name, { step, en, start: scenes3d[name], auto: anim.on, touch, onready: () => (ready = true) });
			} catch { failed = true; } // pas de 3D possible : l'image reste
		};
		const io = new IntersectionObserver((es) => {
			// Plusieurs changements peuvent arriver ensemble (défilement rapide) : on les regarde tous, pas seulement le premier
			if (!es.some((e) => e.isIntersecting)) return;
			io.disconnect();
			const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(start, { timeout: 1200 }) : setTimeout(start, 200));
			if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
		}, { rootMargin: '300px' });
		io.observe(canvas!);
		return () => { gone = true; io.disconnect(); scene?.destroy(); };
	});
	$effect(() => { const on = anim.on; scene?.setAuto(on); });
	$effect(() => { const n = step; scene?.setStep(n); });
</script>

<div class="stage" class:ready class:light={failed}>
	<Pic {name} {sizes} {eager} />
	{#if has && !failed}<canvas bind:this={canvas} class:touch aria-hidden="true"></canvas>{/if}
	{#if touch && anim.reduced && !anim.on}
		<button type="button" onclick={() => anim.enable()}>{en ? 'Play animations' : 'Activer les animations'}</button>
	{/if}
</div>

<style>
	.stage { position: relative; width: 100%; height: 100%; background: rgb(var(--night)); }
	canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; pointer-events: none; }
	canvas.touch { touch-action: pan-y; cursor: grab; }
	.ready canvas { opacity: 1; }
	.ready canvas.touch { pointer-events: auto; }
	canvas.touch:active { cursor: grabbing; }
	.light { overflow: hidden; perspective: 900px; }
	.light :global(img) { animation: sway 9s ease-in-out infinite alternate; }
	@keyframes sway { from { transform: rotateY(-9deg) rotateX(3deg) scale(1.02); } to { transform: rotateY(9deg) rotateX(-3deg) scale(1.06); } }
	.ready :global(img) { visibility: hidden; }
	button { position: absolute; left: 50%; bottom: 1rem; transform: translateX(-50%); z-index: 2; white-space: nowrap; background: rgb(var(--lime)); color: rgb(var(--night)); font-weight: 650; font-size: 0.95rem; padding: 0.7rem 1.2rem; border-radius: 999px; }
</style>
