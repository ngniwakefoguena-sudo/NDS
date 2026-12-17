<script lang="ts">
	import { track } from '$utils/track';
	import { lazyPoster } from '$lib/actions/playInView';

	type Item = { slug: string; label: string; title: string; href: string; cta: string };
	let {
		items,
		title,
		text = '',
		id = 'videos'
	}: { items: Item[]; kicker?: string; title: string; text?: string; id?: string } = $props();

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
			<h2 id="{id}-title" class="vs-title">{title}</h2>
			{#if text}<p class="vs-text">{text}</p>{/if}
		</header>
		<div class="vs-grid">
			{#each items as it, i (it.slug)}
				<article class="vs-card" style="--k:{i - (items.length - 1) / 2}">
					<div class="vs-frame">
						<video
							use:lazyPoster={`/videos/presentation-${it.slug}.jpg`}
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
					<a href={it.href} class="vs-link">{it.cta}</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.vs { padding: 4.5rem 0; background: rgb(var(--bg)); }
	.vs-wrap { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; }
	@media (min-width: 768px) { .vs-wrap { padding: 0 2rem; } }
	.vs-head { max-width: 46rem; margin: 0 0 2.75rem; }
	.vs-title { font-size: clamp(1.9rem, 3.8vw, 3.3rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.01em; margin: 0 0 .75rem; }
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
	.vs-frame { border-radius: var(--r); overflow: hidden; background: #0c110d; aspect-ratio: 9 / 16;  }
	video { width: 100%; height: 100%; display: block; object-fit: cover; }
	.vs-label { margin-top: .9rem; font-size: .92rem; font-weight: 600; color: rgb(var(--accent-2)); }
	.vs-card-title { font-size: 1.1rem; font-weight: 650; line-height: 1.3; margin: .3rem 0 .5rem; }
	.vs-link { margin-top: auto; display: inline-flex; align-items: center; gap: .35rem; font-weight: 600; font-size: .92rem; text-decoration: underline; text-underline-offset: 3px; }

	@media (min-width: 1100px) { .vs-grid { grid-template-columns: repeat(5, 1fr); } }
	.vs-frame { transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
	.vs-card:hover .vs-frame { transform: translateY(-8px); }
</style>
