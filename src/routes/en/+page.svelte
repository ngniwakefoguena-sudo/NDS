<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Home from '$lib/components/Home.svelte';
	import { servicesEn } from '$lib/data/services.en';
	import { site } from '$lib/data/site';
</script>

<Seo
	title="Web development company and AI automation agency"
	description="Website development, mobile apps, AI agents, automation and SEO for businesses worldwide. 100% remote, in English or French. Free quote within 24 hours."
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: 'Norbert Digital Service: web, mobile and AI agency',
		inLanguage: 'en',
		url: `${site.url}/en`,
		isPartOf: { '@id': `${site.url}/#website` },
		about: { '@id': `${site.url}/#organisation` }
	}}
/>

<Home lang="en" services={servicesEn.slice(0, 6)} />
