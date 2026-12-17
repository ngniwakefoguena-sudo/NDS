<script lang="ts">
	import PageHead from '$lib/components/PageHead.svelte';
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

<PageHead title="Combien coûte votre projet ? Réponse en 1 minute." text="4 questions, une fourchette de prix immédiate, puis un devis précis et gratuit si vous le souhaitez. Projets à partir de 1&nbsp;500&nbsp;€." shape="calc">
	<ul class="trust">
			<li><Clock size={16} /> Devis détaillé sous 24 h</li>
			<li><ShieldCheck size={16} /> Sans engagement</li>
			<li><Globe size={16} /> France, Afrique et partout dans le monde</li>
		</ul>
</PageHead>

<section class="est-body">
	<div class="wrap">
		<Estimator lang="fr" />
	</div>
</section>

<style>
	.wrap { max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; }
	.trust { list-style: none; display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; padding: 0; margin: 1.25rem 0 0; font-size: .95rem; font-weight: 600; }
	.trust li { display: inline-flex; align-items: center; gap: .35rem; }
	.est-body { padding: 3.5rem 0 5rem; }
</style>
