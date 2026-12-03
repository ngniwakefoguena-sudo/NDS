<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Estimator from '$lib/components/Estimator.svelte';
	import { site } from '$lib/data/site';
	import { Clock, ShieldCheck, Globe } from 'lucide-svelte';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'Simulateur de prix de site internet et d’application',
		url: `${site.url}/estimation`,
		applicationCategory: 'BusinessApplication',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
		provider: { '@type': 'Organization', name: site.name, url: site.url }
	};
</script>

<Seo
	title="Combien coûte votre site ou votre application ? Estimation gratuite en 1 minute"
	description="Simulateur gratuit : répondez à 4 questions et obtenez une estimation du prix de votre site internet, application mobile, chatbot IA ou référencement. Projets à partir de 1 500 €."
	{jsonLd}
/>

<section class="est-hero">
	<div class="wrap">
		<span class="kicker">Simulateur gratuit</span>
		<h1>Combien coûte votre projet ?<br /><span class="hl">Réponse en 1 minute.</span></h1>
		<p>4 questions, une fourchette de prix immédiate, puis un devis précis et gratuit si vous le souhaitez. Projets à partir de <strong>1&nbsp;500&nbsp;€</strong>.</p>
		<ul class="trust">
			<li><Clock size={16} /> Devis détaillé sous 24 h</li>
			<li><ShieldCheck size={16} /> Sans engagement</li>
			<li><Globe size={16} /> France, Afrique et partout dans le monde</li>
		</ul>
	</div>
</section>

<section class="est-body">
	<div class="wrap">
		<Estimator lang="fr" />
	</div>
</section>

<style>
	.est-hero { padding: clamp(6.5rem, 12vw, 8.5rem) 0 2rem; text-align: center; }
	.wrap { max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; }
	.kicker { display: inline-block; font-size: .78rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #65a30d; }
	h1 { font-size: clamp(2rem, 5vw, 3.2rem); font-weight: 800; letter-spacing: -.02em; line-height: 1.1; margin: .6rem 0 1rem; }
	.hl { color: #65a30d; }
	p { max-width: 620px; margin: 0 auto; opacity: .8; font-size: 1.05rem; }
	.trust { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem 1.25rem; padding: 0; margin: 1.25rem 0 0; font-size: .88rem; opacity: .8; }
	.trust li { display: inline-flex; align-items: center; gap: .35rem; }
	.est-body { padding: 1rem 0 5rem; }
</style>
