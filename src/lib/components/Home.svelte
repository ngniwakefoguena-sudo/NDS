<script lang="ts">
	import Hero from './Hero.svelte';
	import Stage from './Stage.svelte';
	import AuditBar from './AuditBar.svelte';
	import Offers from './Offers.svelte';
	import Method from './Method.svelte';
	import Parcours from './Parcours.svelte';
	import Avis from './Avis.svelte';
	import PartnerCube from './PartnerCube.svelte';
	import VideoShorts from './VideoShorts.svelte';
	import FollowUs from './FollowUs.svelte';
	import { reveal, tilt } from '$lib/actions/motion';
	import VideoPlayer from './VideoPlayer.svelte';
	import Scene3D from './Scene3D.svelte';
	import { home } from '$lib/data/home';

	/* Page d'accueil, commune au français et à l'anglais (textes : src/lib/data/home.ts) */
	let {
		lang,
		featured = [],
		posts = []
	}: {
		lang: 'fr' | 'en';
		featured?: { slug: string; title: string; cover?: string; tagline_fr?: string }[];
		posts?: { slug: string; title: string }[];
	} = $props();

	const t = $derived(home[lang]);
	const base = $derived(lang === 'en' ? '/en' : '');
</script>

<Hero {...t.hero} />

<AuditBar {lang} />

<Parcours {lang} />

<PartnerCube title={t.partners.title} text={t.partners.text} />

<Avis {lang} />

{#each t.products as p, i (p.name)}
	<section class="prod" class:ink={i % 2 === 0} aria-labelledby="{p.name}-title">
		<div class="in duo" class:flip={i % 2 === 1}>
			<div class="screen" class:sc={p.scene}>
					{#if p.scene}<Scene3D lazy name={p.scene} width={1200} height={1080} alt={p.videoLabel} />{:else}<VideoPlayer src={p.video ?? ''} poster={p.poster ?? ''} label={p.videoLabel} en={lang === 'en'} />{/if}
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

<Offers {lang} />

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
						<a href="{base}/projects/{p.slug}" use:tilt={6}>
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

<Method {lang} />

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
		<div class="obj"><Stage name="3d-code" sizes="(min-width: 900px) 42vw, 92vw" /></div>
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
	.in { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; }
	h2 { font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.03em; margin: 0; }
	.btns { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.8rem; }

	.prod { padding: 4.5rem 0; background: rgb(var(--bg)); color: rgb(var(--ink)); overflow: hidden; }
	.prod.ink { background: rgb(var(--night)); color: #f2f5ec; --ink: 242 245 236; }
	.duo { display: grid; gap: 2.5rem; align-items: center; }
	.prod p { margin: 1.2rem 0 0; font-size: 1rem; line-height: 1.6; max-width: 34rem; opacity: 0.85; }
	.prod ul { list-style: none; margin: 1.5rem 0 0; padding: 0; font-weight: 600; }
	.prod li { padding: 0.8rem 0; border-top: 1px solid rgb(var(--ink) / 0.2); }
	.prod li:last-child { border-bottom: 1px solid rgb(var(--ink) / 0.2); }
	.screen { aspect-ratio: 16 / 9; border-radius: 28px; overflow: hidden; }
	.screen.sc { aspect-ratio: 1200 / 1080; }

	header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 1rem 2rem; margin-bottom: 2.2rem; }
	.more { font-weight: 650; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
	.work { background: rgb(var(--mist)); padding: 4.5rem 0; overflow: hidden; }
	.cards { display: grid; gap: 2rem; }
	.cards a { display: block; }
	.cards img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 26px; background: rgb(var(--bg)); }
	.cards h3 { font-size: 1.3rem; font-weight: 650; letter-spacing: -0.02em; line-height: 1.2; margin: 1.1rem 0 0.35rem; }
	.cards p { margin: 0; color: rgb(var(--muted)); line-height: 1.5; }

	.guides { background: rgb(var(--bg)); padding: 4.5rem 0; }
	.guides ul { list-style: none; margin: 0; padding: 0; display: grid; column-gap: 3rem; }
	.guides li { border-top: 1px solid rgb(var(--ink) / 0.2); }
	.guides a:not(.more) { display: block; padding: 1.15rem 0; font-weight: 600; font-size: 1rem; line-height: 1.4; transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.25, 1), color 0.3s; }
	.guides a:not(.more):hover { transform: translateX(10px); color: rgb(var(--accent-2)); }

	.cta { background: rgb(var(--bg)); padding: 0 0.6rem; }
	.cta .in { background: rgb(var(--lime)); color: rgb(var(--night)); border-radius: 32px; padding: 0.6rem; display: grid; align-items: center; }
	.obj { border-radius: 26px; overflow: hidden; aspect-ratio: 5 / 4; }
	.txt { padding: 2rem 1rem 1.6rem; }
	.txt p { margin: 1rem 0 0; font-size: 1rem; line-height: 1.55; max-width: 34rem; }
	.follow-wrap { background: rgb(var(--bg)); padding: 1px 1.25rem; }
	@media (max-width: 480px) { .btns .b { flex: 1 1 100%; } }

	@media (min-width: 900px) {
		.in { padding: 0 2rem; }
		.prod, .work, .guides { padding: 7rem 0; }
		.duo { grid-template-columns: 1.25fr 1fr; gap: 5rem; }
		.duo.flip { grid-template-columns: 1fr 1.25fr; }
		.duo.flip .screen { order: 1; }
		.cards { grid-template-columns: repeat(3, 1fr); }
		.guides ul { grid-template-columns: 1fr 1fr; }
		.cta { padding: 0 2rem; }
		.cta .in { grid-template-columns: 1fr 1.1fr; gap: 2rem; }
		.obj { align-self: center; width: 100%; }
		.txt { padding: 4rem 2rem 4rem 1rem; }
	}
</style>
