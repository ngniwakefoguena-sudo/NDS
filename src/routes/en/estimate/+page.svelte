<script lang="ts">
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

<section class="est-hero">
	<div class="wrap">
		<span class="kicker">Free estimator</span>
		<h1>How much will your project cost?<br /><span class="hl">Answer in 1 minute.</span></h1>
		<p>4 questions, an instant price range, then a precise free quote if you want one. Projects from <strong>€1,500</strong>.</p>
		<ul class="trust">
			<li><Clock size={16} /> Detailed quote within 24 hours</li>
			<li><ShieldCheck size={16} /> No commitment</li>
			<li><Globe size={16} /> Europe, Africa and worldwide</li>
		</ul>
	</div>
</section>

<section class="est-body">
	<div class="wrap">
		<Estimator lang="en" />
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
