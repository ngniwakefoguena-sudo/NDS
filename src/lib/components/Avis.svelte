<script lang="ts">
	import { avis, GOOGLE_FICHE, NOTE } from '$lib/data/avis';

	/* Avis clients réels, repris de la fiche Google. Le lien permet au visiteur de vérifier. */
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const en = $derived(lang === 'en');
</script>

<section class="av" aria-labelledby="avis-title">
	<div class="in">
		<div class="head">
			<h2 id="avis-title">{en ? 'What our clients say' : 'Ce que disent nos clients'}</h2>
			<p class="note">
				<span class="big">{en ? NOTE.valueEn : NOTE.value}</span>
				<span class="stars" aria-hidden="true">★★★★★</span>
				<span>{en ? `${NOTE.count} reviews on Google` : `${NOTE.count} avis sur Google`}</span>
			</p>
			<a class="more" href={GOOGLE_FICHE} target="_blank" rel="noopener">{en ? 'Read all reviews on Google' : 'Lire tous les avis sur Google'}</a>
		</div>
		<div class="list">
			{#each avis as a (a.name)}
				<figure class:long={a.text.length > 200}>
					<span class="stars" role="img" aria-label={en ? '5 stars out of 5' : '5 étoiles sur 5'}>★★★★★</span>
					<blockquote lang="fr"><p>{a.text}</p></blockquote>
					<figcaption><strong>{a.name}</strong> {en ? `Google review, ${a.dateEn}` : `avis Google, ${a.date}`}</figcaption>
				</figure>
			{/each}
		</div>
		{#if en}<p class="lang">Reviews are shown in their original language (French).</p>{/if}
	</div>
</section>

<style>
	.av { padding: 4.5rem 1.25rem; background: rgb(var(--paper, 246 247 243)); color: rgb(var(--night)); }
	.in { max-width: 72rem; margin: 0 auto; display: grid; gap: 2.2rem; }
	h2 { font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; letter-spacing: -0.03em; line-height: 1.12; margin: 0; }
	.note { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.5rem; margin: 0.9rem 0 0.4rem; color: #3d423a; }
	.big { font-size: 2.2rem; font-weight: 700; letter-spacing: -0.03em; color: rgb(var(--night)); }
	.stars { color: #e8a200; letter-spacing: 0.08em; }
	.more { font-weight: 650; color: #3f6b00; text-decoration: underline; text-underline-offset: 3px; }
	.list { display: grid; gap: 1.25rem; }
	figure { margin: 0; padding: 1.6rem 1.5rem; border-radius: 1.4rem; background: #fff; border: 1px solid rgb(14 15 14 / 0.08); display: flex; flex-direction: column; gap: 0.9rem; }
	blockquote { margin: 0; }
	blockquote p { margin: 0; font-size: 1.05rem; line-height: 1.6; }
	.long blockquote p { font-size: 1rem; }
	figure:not(.long) blockquote p { font-size: 1.3rem; line-height: 1.4; font-weight: 600; letter-spacing: -0.01em; }
	figcaption { font-size: 0.92rem; color: #5a6056; margin-top: auto; }
	figcaption strong { color: rgb(var(--night)); margin-right: 0.35rem; }
	.lang { margin: -1rem 0 0; font-size: 0.85rem; color: #5a6056; }
	@media (min-width: 900px) {
		.av { padding: 5.5rem 2rem; }
		.in { grid-template-columns: 1fr 2.2fr; align-items: start; }
		.list { grid-template-columns: 1.5fr 1fr; }
		.lang { grid-column: 2; }
	}
</style>
