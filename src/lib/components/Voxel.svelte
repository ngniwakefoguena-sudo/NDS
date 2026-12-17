<script lang="ts">
	import { onMount } from 'svelte';
	import { mountVoxels, type VoxelScene } from '$lib/utils/voxels';

	/* Objet 3D décoratif en cubes. Un clic le fait éclater puis se reconstruire. */
	let { shape, tone = 'neon' }: { shape: string; tone?: 'neon' | 'tech' | 'lime' } = $props();
	let canvas: HTMLCanvasElement;
	let scene: VoxelScene | null = $state.raw(null);

	onMount(() => {
		let dead = false;
		const io = new IntersectionObserver(
			([e]) => {
				if (!e.isIntersecting) return;
				io.disconnect();
				mountVoxels(canvas, { shape, tone }).then((s) => (dead ? s?.destroy() : (scene = s)));
			},
			{ rootMargin: '300px' }
		);
		io.observe(canvas);
		return () => { dead = true; io.disconnect(); scene?.destroy(); };
	});
	$effect(() => { scene?.setShape(shape, tone); });
</script>

<canvas bind:this={canvas} aria-hidden="true" onclick={() => scene?.burst()}></canvas>

<style>
	canvas { display: block; width: 100%; height: 100%; opacity: 0; transition: opacity 0.5s; }
	canvas:global(.on) { opacity: 1; }
</style>
