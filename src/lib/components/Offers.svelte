<script lang="ts">
	import { vente } from '$lib/data/vente';
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const t = $derived(vente[lang].offers);
</script>

<section class="of" aria-labelledby="offers-title">
	<div class="in">
		<h2 id="offers-title">{t.title}</h2>
		<p class="lead">{t.text}</p>
		<div class="grid">
			{#each t.items as o, i (o.name)}
				<article class:main={i === 0}>
					<h3>{o.name}</h3>
					<p class="price"><span>{vente[lang].from}</span> {o.price}</p>
					<p class="for">{o.for}</p>
					<ul>
						{#each o.list as l}<li><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" /></svg>{l}</li>{/each}
					</ul>
					<a class="b" class:dark={i === 0} href={o.quote}>{t.quote}</a>
					<a class="more" href={o.href}>{t.more}<span class="sr-only"> : {o.name}</span></a>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.of { background: rgb(var(--bg)); color: rgb(var(--ink)); padding: 4.5rem 0; }
	.in { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; }
	h2 { font-size: clamp(1.9rem, 3.8vw, 3.3rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.03em; margin: 0; }
	.lead { margin: 1rem 0 2rem; max-width: 38rem; font-size: 1.08rem; line-height: 1.6; color: rgb(var(--muted)); }
	.grid { display: grid; gap: 1.1rem; }
	article { display: flex; flex-direction: column; background: rgb(var(--surface)); border-radius: 28px; padding: 1.8rem 1.5rem 1.5rem; }
	article.main { background: rgb(var(--lime)); color: rgb(var(--night)); }
	h3 { font-size: 1.3rem; font-weight: 650; letter-spacing: -0.02em; margin: 0; }
	.price { font-family: 'Sora', sans-serif; font-size: 2.6rem; font-weight: 650; letter-spacing: -0.04em; line-height: 1.1; margin: 1rem 0 0; }
	.price span { display: block; font-family: 'Instrument Sans', sans-serif; font-size: 1rem; font-weight: 600; letter-spacing: 0; margin-bottom: 0.2rem; }
	.for { margin: 0.9rem 0 1.2rem; line-height: 1.5; }
	ul { list-style: none; margin: 0 0 1.8rem; padding: 0; display: grid; gap: 0.7rem; }
	li { display: flex; gap: 0.65rem; line-height: 1.4; }
	li svg { flex-shrink: 0; margin-top: 0.15rem; }
	.b { margin-top: auto; }
	.main .b.dark { background: rgb(var(--night)) !important; color: #fff !important; }
	.more { text-align: center; padding: 0.95rem 0 0.2rem; font-weight: 650; text-decoration: underline; text-underline-offset: 4px; }
	@media (min-width: 900px) { .of { padding: 7rem 0; } .in { padding: 0 2rem; } .grid { grid-template-columns: repeat(3, 1fr); } article { padding: 2.2rem 2rem 1.8rem; } }
</style>
