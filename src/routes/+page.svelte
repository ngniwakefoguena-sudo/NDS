<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Home from '$lib/components/Home.svelte';
	import { servicePages } from '$lib/data/services';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Agence web et digitale : création de site internet, application et IA"
	description="Agence web et de marketing digital, services digitaux pour entreprises : création de site internet, application mobile, chatbot IA, automatisation et SEO pour les entreprises du monde entier, 100 % à distance. Devis gratuit sous 24h."
/>

<Home lang="fr" services={servicePages.slice(0, 6)} featured={data.featured} posts={data.posts} />
