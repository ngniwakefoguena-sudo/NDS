<script lang="ts">
	import { track } from '$utils/track';
	import { ArrowRight } from 'lucide-svelte';

	type Item = { slug: string; label: string; title: string; href: string; cta: string };
	let {
		items,
		kicker,
		title,
		text = '',
		id = 'videos'
	}: { items: Item[]; kicker: string; title: string; text?: string; id?: string } = $props();

	const seen = new Set<string>();
	function onPlay(e: Event, slug: string) {
		// Une seule vidéo joue à la fois
		document.querySelectorAll<HTMLVideoElement>('.vs-card video').forEach((v) => {
			if (v !== e.currentTarget) v.pause();
		});
		if (!seen.has(slug)) {
			seen.add(slug);
			track('video_view', { video: `/videos/presentation-${slug}.mp4` });
		}
	}
</script>

<section class="vs" aria-labelledby="{id}-title">
	<div class="vs-wrap">
		<header class="vs-head">
			<span class="vs-kicker">{kicker}</span>
			<h2 id="{id}-title" class="vs-title">{title}</h2>
			{#if text}<p class="vs-text">{text}</p>{/if}
		</header>
		<div class="vs-grid">
			{#each items as it (it.slug)}
				<article class="vs-card">
					<div class="vs-frame">
						<video
							poster="/videos/presentation-{it.slug}.jpg"
							controls
							playsinline
							preload="none"
							aria-label={it.title}
							onplay={(e) => onPlay(e, it.slug)}
						>
							<source src="/videos/presentation-{it.slug}.mp4" type="video/mp4" />
						</video>
					</div>
					<span class="vs-label">{it.label}</span>
					<h3 class="vs-card-title">{it.title}</h3>
					<a href={it.href} class="vs-link">{it.cta} <ArrowRight class="w-4 h-4" /></a>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.vs { padding: 4.5rem 0; background: rgb(var(--bg)); }
	.vs-wrap { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; }
	@media (min-width: 768px) { .vs-wrap { padding: 0 2rem; } }
	.vs-head { text-align: center; max-width: 46rem; margin: 0 auto 2.25rem; }
	.vs-kicker { display: inline-block; font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: rgb(var(--accent-2)); margin-bottom: .8rem; }
	.vs-title { font-size: clamp(1.6rem, 3.5vw, 2.4rem); font-weight: 800; letter-spacing: -.02em; margin: 0 0 .75rem; }
	.vs-text { opacity: .75; margin: 0; }
	.vs-grid {
		display: grid; gap: 1.25rem;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
	}
	@media (max-width: 640px) {
		.vs-grid { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: .5rem; }
		.vs-card { flex: 0 0 72%; scroll-snap-align: start; }
	}
	.vs-card { display: flex; flex-direction: column; }
	.vs-frame { border-radius: 18px; overflow: hidden; background: #0c110d; aspect-ratio: 9 / 16; box-shadow: 0 24px 60px -30px rgba(0,0,0,.45); }
	video { width: 100%; height: 100%; display: block; object-fit: cover; }
	.vs-label { margin-top: .9rem; font-size: .72rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: rgb(var(--accent-2)); }
	.vs-card-title { font-size: 1.05rem; font-weight: 700; line-height: 1.3; margin: .3rem 0 .5rem; }
	.vs-link { margin-top: auto; display: inline-flex; align-items: center; gap: .35rem; font-weight: 600; font-size: .92rem; text-decoration: underline; text-underline-offset: 3px; }
</style>
