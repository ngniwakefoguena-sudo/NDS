<script lang="ts">
	import Stage from './Stage.svelte';
	import HeroCopy from './HeroCopy.svelte';
	import PartnerCube from './PartnerCube.svelte';
	import VideoShorts from './VideoShorts.svelte';
	import FollowUs from './FollowUs.svelte';
	import Voxel from './Voxel.svelte';
	import { reveal, tilt } from '$lib/actions/motion';
	import { playInView } from '$lib/actions/playInView';
	import { home } from '$lib/data/home';

	/* Page d'accueil, commune au français et à l'anglais (textes : src/lib/data/home.ts) */
	type Svc = { description?: string; stack?: string[]; page: { slug: string; h1: string; description?: string } };
	let {
		lang,
		services,
		featured = [],
		posts = []
	}: {
		lang: 'fr' | 'en';
		services: Svc[];
		featured?: { slug: string; title: string; cover?: string; tagline_fr?: string }[];
		posts?: { slug: string; title: string }[];
	} = $props();

	const t = $derived(home[lang]);
	const base = $derived(lang === 'en' ? '/en' : '');
	const items = $derived(
		services.map((s) => ({
			title: s.page.h1,
			text: s.description ?? s.page.description ?? '',
			href: `${base}/services/${s.page.slug}`,
			tags: s.stack?.slice(0, 5)
		}))
	);
</script>

<Stage {items} cta={t.seeService}>
	{#snippet hero()}<HeroCopy {...t.hero} />{/snippet}
</Stage>

<a class="all" href="{base}/services">
	<span class="in"><strong>{t.all.title}</strong><span>{t.all.text}</span></span>
</a>

<PartnerCube title={t.partners.title} text={t.partners.text} />

{#each t.products as p, i (p.name)}
	<section class="prod" class:ink={i === 0} aria-labelledby="{p.name}-title">
		<div class="in duo" class:flip={i === 1}>
			<div class="screen">
				<div class="cadre">
					<video src={p.video} poster={p.poster} use:playInView muted loop playsinline controls preload="none" aria-label={p.videoLabel}></video>
				</div>
			</div>
			<div use:reveal>
				<h2 id="{p.name}-title">{p.title}</h2>
				<p>{p.text}</p>
				<ul>{#each p.points as x}<li>{x}</li>{/each}</ul>
				<div class="btns">
					<a class="b" href={p.href}>{p.cta}</a>
					<a class="b line" href="{p.href}#demo">{t.demo}</a>
				</div>
			</div>
		</div>
	</section>
{/each}

<VideoShorts title={t.videos.title} text={t.videos.text} items={t.videos.items} />

{#if featured.length}
	<section class="work" aria-labelledby="work-title">
		<div class="in">
			<header>
				<h2 id="work-title">{t.work.title}</h2>
				<a class="more" href="{base}/projects">{t.work.all}</a>
			</header>
			<div class="cards" use:reveal={{ stagger: 140 }}>
				{#each featured as p (p.slug)}
					<div data-reveal-item>
						<a href="{base}/projects/{p.slug}" use:tilt={14}>
							{#if p.cover}<img src={p.cover} alt={p.title} loading="lazy" decoding="async" width="640" height="420" />{/if}
							<h3>{p.title}</h3>
							<p>{p.tagline_fr}</p>
						</a>
					</div>
				{/each}
			</div>
		</div>
	</section>
{/if}

{#if posts.length}
	<section class="guides" aria-labelledby="guides-title">
		<div class="in">
			<header>
				<h2 id="guides-title">{t.guides.title}</h2>
				<a class="more" href="{base}/blog">{t.guides.all}</a>
			</header>
			<ul use:reveal={{ stagger: 60 }}>
				{#each posts as p (p.slug)}
					<li data-reveal-item><a href="{base}/blog/{p.slug}">{p.title}</a></li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<section class="cta on-lime" aria-labelledby="cta-title">
	<div class="in">
		<div class="obj"><Voxel shape="envelope" tone="lime" /></div>
		<div class="txt">
			<h2 id="cta-title">{t.cta.title}</h2>
			<p>{t.cta.text}</p>
			<p><strong>{t.cta.offerLabel}</strong> {t.cta.offer}</p>
			<div class="btns">
				<a class="b dark" href={t.cta.estimate.href}>{t.cta.estimate.label}</a>
				<a class="b line" href={t.cta.audit.href}>{t.cta.audit.label}</a>
				<a class="b line" href="https://wa.me/33659173774" target="_blank" rel="noopener">{t.cta.wa}</a>
			</div>
		</div>
	</div>
</section>

<div class="follow-wrap"><FollowUs {lang} /></div>

<style>
	.in { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; }
	h2 { font-size: clamp(2.2rem, 4.6vw, 3.8rem); font-weight: 750; line-height: 1; letter-spacing: -0.01em; margin: 0; }
	.btns { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.8rem; }

	.all { display: block; position: relative; background: rgb(var(--lime)); color: rgb(var(--night)); padding: 1.6rem 0; }
	.all .in { display: flex; flex-wrap: wrap; gap: 0.3rem 2rem; align-items: baseline; }
	.all strong { font-family: 'Saira NDS', sans-serif; font-size: 1.6rem; font-weight: 700; line-height: 1.1; }
	.all:hover strong { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 3px; }

	.prod { padding: 5rem 0; background: rgb(var(--bg)); color: rgb(var(--ink)); overflow: hidden; }
	.prod.ink { background: rgb(var(--night)); color: #f2f5ec; --ink: 242 245 236; }
	.duo { display: grid; gap: 3rem; align-items: center; }
	.prod p { margin: 1.2rem 0 0; font-size: 1.05rem; line-height: 1.6; max-width: 34rem; }
	.prod ul { list-style: none; margin: 1.5rem 0 0; padding: 0; font-weight: 600; }
	.prod li { padding: 0.65rem 0; border-top: 2px solid rgb(var(--ink) / 0.16); }
	.prod li:last-child { border-bottom: 2px solid rgb(var(--ink) / 0.16); }
	.cadre { margin: 16px; }
	video { display: block; width: 100%; aspect-ratio: 16 / 9; background: #0c110d; }
	/* L'écran se relève en 3D au rythme du défilement */
	.screen { perspective: 1300px; }
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			.cadre { animation: lift linear both; animation-timeline: view(); animation-range: entry 0% cover 48%; transform-origin: 50% 100%; }
			.flip .cadre { animation-name: lift2; }
		}
	}
	@keyframes lift { from { transform: rotateX(48deg) rotateY(-26deg) scale(0.82); } to { transform: none; } }
	@keyframes lift2 { from { transform: rotateX(48deg) rotateY(26deg) scale(0.82); } to { transform: none; } }

	header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 1rem 2rem; margin-bottom: 2.5rem; }
	.more { font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.work { background: rgb(var(--mist)); padding: 5rem 0; overflow: hidden; }
	.cards { display: grid; gap: 2rem; }
	.cards a { display: block; }
	.cards img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: var(--r); background: rgb(var(--bg)); }
	.cards h3 { font-size: 1.6rem; font-weight: 700; line-height: 1.1; margin: 1.1rem 0 0.35rem; transform: translateZ(34px); }
	.cards p { margin: 0; color: rgb(var(--muted)); line-height: 1.5; transform: translateZ(22px); }

	.guides { background: rgb(var(--bg)); padding: 5rem 0; }
	.guides ul { list-style: none; margin: 0; padding: 0; display: grid; column-gap: 3rem; }
	.guides li { border-top: 2px solid rgb(var(--ink) / 0.16); }
	.guides a:not(.more) { display: block; padding: 1.1rem 0; font-weight: 600; font-size: 1.05rem; line-height: 1.4; transform-origin: 0 50%; transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.25, 1), color 0.3s; }
	.guides a:not(.more):hover { transform: perspective(700px) rotateY(-9deg) translateX(10px); color: rgb(var(--accent-2)); }

	.cta { background: rgb(var(--lime)); color: rgb(var(--night)); overflow: hidden; }
	.cta .in { display: grid; align-items: center; }
	.obj { height: 17rem; margin: 0 -1.25rem; }
	.txt { padding-bottom: 4rem; }
	.txt p { margin: 1rem 0 0; font-size: 1.08rem; line-height: 1.55; max-width: 34rem; }
	.follow-wrap { background: rgb(var(--bg)); padding: 1px 1.25rem; }
	@media (max-width: 480px) { .btns .b { flex: 1 1 100%; } }

	@media (min-width: 900px) {
		.in { padding: 0 2rem; }
		.prod, .work, .guides { padding: 8rem 0; }
		.duo { grid-template-columns: 1.25fr 1fr; gap: 5rem; }
		.duo.flip { grid-template-columns: 1fr 1.25fr; }
		.duo.flip .screen { order: 1; }
		.cards { grid-template-columns: repeat(3, 1fr); }
		.guides ul { grid-template-columns: 1fr 1fr; }
		.cta .in { grid-template-columns: 1fr 1fr; gap: 3rem; }
		.obj { height: 36rem; margin: 0; }
		.txt { padding: 4rem 0; }
	}
</style>
