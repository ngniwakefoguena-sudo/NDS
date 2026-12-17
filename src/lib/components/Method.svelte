<script lang="ts">
	import { vente } from '$lib/data/vente';
	import Pic from './Pic.svelte';
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const t = $derived(vente[lang]);
	const ld = $derived(JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }).replace(/</g, '\\u003c'));
</script>

<svelte:head>{@html `<script type="application/ld+json">${ld}</` + 'script>'}</svelte:head>

<section class="st" aria-labelledby="steps-title">
	<div class="in two">
		<div class="pic"><Pic name="equipe" sizes="(min-width: 1000px) 44vw, 92vw" /></div>
		<div>
			<h2 id="steps-title">{t.steps.title}</h2>
			<ol>
				{#each t.steps.items as [a, b], i}<li><span class="n" aria-hidden="true">{i + 1}</span><div><h3>{a}</h3><p>{b}</p></div></li>{/each}
			</ol>
		</div>
	</div>
</section>

<section class="fq" aria-labelledby="faq-title">
	<div class="in two">
		<div>
			<h2 id="faq-title">{t.faq.title}</h2>
			<button class="b" type="button" onclick={() => window.dispatchEvent(new Event('chaya:ouvrir'))}>{t.faq.ask}</button>
		</div>
		<div>
			{#each t.faq.items as f}
				<details><summary>{f.q}</summary><p>{f.a}</p></details>
			{/each}
		</div>
	</div>
</section>

<style>
	.in { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; }
	h2 { font-size: clamp(1.9rem, 3.8vw, 3.3rem); font-weight: 650; line-height: 1.1; letter-spacing: -0.03em; margin: 0; }
	.st { background: rgb(var(--night)); color: #f4f6f1; padding: 4.5rem 0; }
	.fq { background: rgb(var(--bg)); color: rgb(var(--ink)); padding: 4.5rem 0; }
	.two { display: grid; gap: 2.2rem; align-items: center; }
	.fq .two { align-items: start; }
	.pic { border-radius: 28px; overflow: hidden; aspect-ratio: 5 / 4; }
	ol { list-style: none; margin: 2rem 0 0; padding: 0; display: grid; gap: 1.5rem; }
	li { display: flex; gap: 1.1rem; }
	.n { flex-shrink: 0; width: 2.6rem; height: 2.6rem; border-radius: 50%; display: grid; place-items: center; font-weight: 700; background: rgb(var(--lime)); color: rgb(var(--night)); }
	h3 { font-size: 1.15rem; font-weight: 650; letter-spacing: -0.01em; line-height: 1.3; margin: 0.15rem 0 0.35rem; }
	li p { margin: 0; line-height: 1.55; color: #c9cdc4; }
	.fq .b { margin-top: 1.6rem; }
	details { border-top: 1px solid rgb(var(--ink) / 0.2); }
	details:last-child { border-bottom: 1px solid rgb(var(--ink) / 0.2); }
	summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 1rem; padding: 1.2rem 0; font-weight: 650; font-size: 1.08rem; line-height: 1.4; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: '+'; font-size: 1.6rem; line-height: 1; font-weight: 500; transition: transform 0.25s; }
	details[open] summary::after { transform: rotate(45deg); }
	details p { margin: 0 0 1.3rem; line-height: 1.6; color: rgb(var(--muted)); max-width: 40rem; }
	@media (min-width: 1000px) { .in { padding: 0 2rem; } .st, .fq { padding: 7rem 0; } .two { grid-template-columns: 1fr 1.15fr; gap: 5rem; } .pic { height: 100%; aspect-ratio: auto; min-height: 32rem; } }
</style>
