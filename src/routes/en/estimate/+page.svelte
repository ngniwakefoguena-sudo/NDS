<script lang="ts">
	import PageHead from '$lib/components/PageHead.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Estimator from '$lib/components/Estimator.svelte';
	import { site } from '$lib/data/site';
	import { Clock, ShieldCheck, Globe } from 'lucide-svelte';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'Website and app price estimator',
		url: `${site.url}/en/estimate`,
		applicationCategory: 'BusinessApplication',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
		provider: { '@type': 'Organization', name: site.name, url: site.url }
	};
</script>

<Seo
	title="How much does a website or app cost? Free estimate in 1 minute"
	description="Free estimator: answer 4 questions and get a price range for your website, mobile app, AI chatbot or SEO project. Projects from €1,500."
	{jsonLd}
/>

<PageHead title="How much will your project cost? Answer in 1 minute." text="4 questions, an instant price range, then a precise free quote if you want one. Projects from €1,500." image="3d-devis">
	<ul class="trust">
			<li><Clock size={16} /> Detailed quote within 24 hours</li>
			<li><ShieldCheck size={16} /> No commitment</li>
			<li><Globe size={16} /> Europe, Africa and worldwide</li>
		</ul>
</PageHead>

<section class="est-body">
	<div class="wrap">
		<Estimator lang="en" />
	</div>
</section>

<style>
	.wrap { max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; }
	.trust { list-style: none; display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; padding: 0; margin: 1.25rem 0 0; font-size: .95rem; font-weight: 600; }
	.trust li { display: inline-flex; align-items: center; gap: .35rem; }
	.est-body { padding: 3.5rem 0 5rem; }
</style>
