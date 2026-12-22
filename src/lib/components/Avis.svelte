<script lang="ts">
	import { avis, GOOGLE_FICHE, NOTE } from '$lib/data/avis';
	import { anim } from '$lib/anim.svelte';
	import { tilt } from '$lib/actions/motion';

	/* Avis clients réels, repris de la fiche Google. Le lien permet au visiteur de vérifier.
	   Animation : à l'arrivée dans l'écran, les cartes sortent de la profondeur l'une après l'autre,
	   puis leurs étoiles s'allument une à une. Sans animation (réglage du téléphone), tout est affiché d'emblée. */
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const en = $derived(lang === 'en');
	let root: HTMLElement;
	let shown = $state(false);

	$effect(() => {
		if (!anim.on) { shown = true; return; }
		const io = new IntersectionObserver((es) => {
			if (es.some((e) => e.isIntersecting)) { shown = true; io.disconnect(); }
		}, { threshold: 0.15 });
		io.observe(root);
		return () => io.disconnect();
	});
</script>

<section class="av" class:go={anim.on} class:shown aria-labelledby="avis-title" bind:this={root}>
	<div class="in">
		<div class="head">
			<h2 id="avis-title">{en ? 'What our clients say' : 'Ce que disent nos clients'}</h2>
			<p class="note">
				<span class="big">{en ? NOTE.valueEn : NOTE.value}</span>
				<span class="stars lead" aria-hidden="true">{#each [0, 1, 2, 3, 4] as s (s)}<i style="--s:{s}">★</i>{/each}</span>
				<span>{en ? `${NOTE.count} reviews on Google` : `${NOTE.count} avis sur Google`}</span>
			</p>
			<a class="more" href={GOOGLE_FICHE} target="_blank" rel="noopener">{en ? 'Read all reviews on Google' : 'Lire tous les avis sur Google'}</a>
			{#if en}<p class="lang">Reviews are shown in their original language (French).</p>{/if}
		</div>
		<div class="list">
			{#each avis as a, i (a.name)}
				<figure class:long={a.text.length > 200} style="--i:{i}" use:tilt={5}>
					<span class="stars" role="img" aria-label={en ? '5 stars out of 5' : '5 étoiles sur 5'}>{#each [0, 1, 2, 3, 4] as s (s)}<i style="--s:{s}" aria-hidden="true">★</i>{/each}</span>
					<blockquote lang="fr"><p>{a.text}</p></blockquote>
					<figcaption><span class="ini" aria-hidden="true">{a.name[0].toUpperCase()}</span><span><strong>{a.name}</strong>{en ? `Google review, ${a.dateEn}` : `Avis Google, ${a.date}`}</span></figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.av { padding: 4.5rem 1.25rem; background: rgb(246 247 243); color: rgb(var(--night)); overflow: hidden; }
	.in { max-width: 72rem; margin: 0 auto; display: grid; gap: 2.2rem; }
	h2 { font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; letter-spacing: -0.03em; line-height: 1.12; margin: 0; }
	.note { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.5rem; margin: 0.9rem 0 0.4rem; color: #3d423a; }
	.big { font-size: 2.2rem; font-weight: 700; letter-spacing: -0.03em; color: rgb(var(--night)); }
	.stars { display: inline-flex; gap: 0.12em; color: #e8a200; }
	.lead { font-size: 1.15rem; }
	.more { font-weight: 650; color: #3f6b00; text-decoration: underline; text-underline-offset: 3px; }
	.lang { margin: 0.8rem 0 0; font-size: 0.85rem; color: #5a6056; }

	.list { display: grid; gap: 1.1rem; perspective: 1100px; }
	figure { margin: 0; padding: 1.5rem 1.4rem; border-radius: 1.4rem; background: #fff; border: 1px solid rgb(14 15 14 / 0.08); display: flex; flex-direction: column; gap: 0.9rem; transform-style: preserve-3d; transition: transform 0.25s, box-shadow 0.3s; }
	figure:hover { box-shadow: 0 22px 44px -18px rgb(14 15 14 / 0.25); }
	blockquote { margin: 0; }
	blockquote p { margin: 0; line-height: 1.6; white-space: pre-line; }
	figure:not(.long) blockquote p { font-size: 1.15rem; line-height: 1.45; font-weight: 600; letter-spacing: -0.01em; }
	figcaption { display: flex; align-items: center; gap: 0.7rem; font-size: 0.88rem; color: #5a6056; margin-top: auto; }
	figcaption strong { display: block; color: rgb(var(--night)); font-size: 0.95rem; }
	.ini { width: 2.3rem; height: 2.3rem; border-radius: 50%; display: grid; place-items: center; flex-shrink: 0; background: rgb(var(--lime)); color: rgb(var(--night)); font-weight: 700; }

	/* ── Animation (seulement si le visiteur accepte les animations) ── */
	.go figure { opacity: 0; transform: translate3d(0, 60px, -220px) rotateX(24deg); }
	.go.shown figure { opacity: 1; transform: none; transition: opacity 0.6s calc(var(--i) * 0.16s), transform 0.9s cubic-bezier(0.2, 0.9, 0.25, 1.15) calc(var(--i) * 0.16s); }
	.go .stars i { opacity: 0.18; transform: scale(0.4) rotate(-40deg); display: inline-block; }
	.go.shown .stars i { opacity: 1; transform: none; transition: opacity 0.3s, transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1); }
	.go.shown figure .stars i { transition-delay: calc(var(--i) * 0.16s + 0.55s + var(--s) * 0.09s); }
	.go.shown .lead i { transition-delay: calc(0.15s + var(--s) * 0.1s); }
	.go.shown .big { animation: pop 0.7s cubic-bezier(0.3, 1.6, 0.5, 1) 0.1s both; }
	@keyframes pop { from { transform: scale(0.6); opacity: 0; } }
	/* La note brille doucement, en continu */
	.go.shown .lead { animation: shine 3.2s ease-in-out 1.6s infinite; }
	@keyframes shine { 50% { filter: drop-shadow(0 0 6px rgb(232 162 0 / 0.7)); } }

	@media (min-width: 900px) {
		.av { padding: 5.5rem 2rem; }
		.in { grid-template-columns: 1fr 2.3fr; align-items: start; }
		.head { position: sticky; top: 7rem; }
		.list { grid-template-columns: 1.35fr 1fr; }
		.long { grid-row: span 3; }
		.long blockquote p { font-size: 1.05rem; }
	}
</style>
