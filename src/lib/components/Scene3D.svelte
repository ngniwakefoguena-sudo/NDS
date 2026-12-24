<script lang="ts">
	import { onMount } from 'svelte';
	import { playInView } from '$lib/actions/playInView';

	/* Animation 3D en boucle : l'image s'affiche d'abord, la vidéo se lance quand elle est visible.
	   Si la personne a réduit les animations, seule l'image reste. */
	let { name, alt, width, height, lazy = false }: { name: string; alt: string; width: number; height: number; lazy?: boolean } = $props();
	let motion = $state(false);

	onMount(() => {
		motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<div class="scene" style="aspect-ratio: {width} / {height}">
	<img src="/videos/{name}.webp" {alt} {width} {height} fetchpriority={lazy ? "auto" : "high"} loading={lazy ? "lazy" : "eager"} decoding="async" />
	{#if motion}
		<video src="/videos/{name}.mp4" use:playInView muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
	{/if}
</div>

<style>
	.scene { position: relative; width: 100%; border-radius: var(--r); overflow: hidden; box-shadow: 0 30px 70px rgba(30, 50, 5, 0.18); }
	img, video { display: block; width: 100%; height: 100%; object-fit: cover; }
	video { position: absolute; inset: 0; }
</style>
