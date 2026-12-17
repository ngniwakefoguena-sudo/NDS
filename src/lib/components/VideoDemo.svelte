<script lang="ts">
	import { onMount } from 'svelte';
	import { track } from '$utils/track';
	let {
		src, poster, title, kicker = '', text = '', vertical = false, cta = null
	}: {
		src: string; poster: string; title: string; kicker?: string; text?: string;
		/** Vidéo verticale avec voix off : lecture au clic, avec le son */
		vertical?: boolean;
		cta?: { href: string; label: string } | null;
	} = $props();
	let video: HTMLVideoElement;
	let started = false;
	onMount(() => {
		if (vertical) {
			const onPlay = () => { if (!started) { started = true; track('video_view', { video: src }); } };
			video.addEventListener('play', onPlay);
			return () => video.removeEventListener('play', onPlay);
		}
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) {
						video.play().catch(() => {});
						if (!started) { started = true; track('video_view', { video: src }); }
					} else video.pause();
				}
			},
			{ threshold: 0.5 }
		);
		io.observe(video);
		return () => io.disconnect();
	});
</script>

<section class="vd" class:vertical>
	<div class="vd-wrap">
		{#if kicker}<span class="vd-kicker">{kicker}</span>{/if}
		<h2 class="vd-title">{title}</h2>
		{#if text}<p class="vd-text">{text}</p>{/if}
		<div class="vd-frame">
			{#if vertical}
				<video bind:this={video} {poster} playsinline controls preload="none" aria-label={title}>
					<source {src} type="video/mp4" />
				</video>
			{:else}
				<video bind:this={video} {poster} muted loop playsinline controls preload="none" aria-label={title}>
					<source {src} type="video/mp4" />
				</video>
			{/if}
		</div>
		{#if cta}<a href={cta.href} class="vd-cta">{cta.label}</a>{/if}
	</div>
</section>

<style>
	.vd { padding: 4.5rem 0; background: rgb(var(--bg)); }
	.vd-wrap { max-width: 1000px; margin: 0 auto; padding: 0 1.25rem; text-align: center; }
	.vd-kicker { display: inline-block; font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: rgb(var(--accent-2)); margin-bottom: .8rem; }
	.vd-title { font-size: clamp(1.6rem, 3.5vw, 2.4rem); font-weight: 800; letter-spacing: -0.01em; margin: 0 0 .75rem; }
	.vd-text { max-width: 620px; margin: 0 auto 1.75rem; opacity: .75; }
	.vd-frame { border-radius: var(--r); overflow: hidden; box-shadow: 0 30px 80px -30px rgba(0,0,0,.45); background: #0c110d; aspect-ratio: 16 / 9; }
	.vertical .vd-frame { aspect-ratio: 9 / 16; max-width: 340px; margin: 0 auto; }
	.vd-cta { display: inline-flex; align-items: center; margin-top: 1.5rem; padding: .85rem 1.5rem; border-radius: var(--r); font-weight: 700; background: rgb(var(--accent)); color: #0c110d; transition: transform .2s; }
	.vd-cta:hover { transform: translateY(-2px); }
	video { width: 100%; height: 100%; display: block; object-fit: cover; }
</style>
