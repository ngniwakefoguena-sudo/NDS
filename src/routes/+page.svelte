<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Home from '$lib/components/Home.svelte';
	import { servicePages } from '$lib/data/services';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Agence web et IA : création de site internet et application"
	description="Agence web et IA : création de site internet professionnel, application mobile, agent IA, automatisation et référencement Google. Devis gratuit sous 24 h."
/>

<Home lang="fr" services={servicePages.slice(0, 6)} featured={data.featured} posts={data.posts} />
