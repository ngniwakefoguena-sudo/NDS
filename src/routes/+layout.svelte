<script lang="ts">

	import '../app.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import TopBar from '$lib/components/TopBar.svelte';
	import { site } from '$lib/data/site';
	import { onMount } from 'svelte';
	import { beforeNavigate, preloadCode } from '$app/navigation';
	import { page } from '$app/state';
	import { navigating, updated } from '$app/state';
	import { trackContactClicks } from '$utils/track';

	let { children } = $props();

	// Nouvelle version en ligne : on recharge la page au prochain clic, pour ne jamais demander une image qui n'existe plus
	beforeNavigate(({ willUnload, to }) => {
		if (updated.current && !willUnload && to?.url) location.href = to.url.href;
	});

	// Mesure des clics WhatsApp / téléphone / e-mail (conversions dans Google Analytics)
	onMount(() => trackContactClicks());

	// Chaya (assistant) chargé après l'affichage de la page, pour ne pas ralentir le premier rendu
	let ChayaComp: any = $state(null);
	onMount(() => {
		const load = () => import('$lib/components/Chaya.svelte').then((m) => (ChayaComp = m.default));
		if ('requestIdleCallback' in window) (window as any).requestIdleCallback(load, { timeout: 3000 });
		else setTimeout(load, 1500);
	});

	// Une fois la page affichée, on prépare les pages du menu une par une : elles s'ouvrent aussitôt au toucher
	onMount(() => {
		const id = setTimeout(async () => {
			const en = page.url.pathname.startsWith('/en');
			for (const p of en ? ['/en/services', '/en/contact', '/en/projects', '/en/blog'] : ['/services', '/contact', '/projects', '/blog', '/services/creation-site-web'])
				await preloadCode(p).catch(() => {});
		}, 5000);
		return () => clearTimeout(id);
	});

	const description = site.description;
</script>

<svelte:head>
	<!-- Netlify Identity chargé conditionnellement pour la performance -->
	<script>
		if (window.location.hash.includes('_token=')) {
			var script = document.createElement('script');
			script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
			document.head.appendChild(script);
		}
	</script>

	<!-- Favicon -->
	<link rel="icon" type="image/png" sizes="64x64" href="/icone-64.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/icone-180.png" />

	<!-- SEO de base : titre, description, canonical et Open Graph sont gérés page par page par <Seo /> -->
	<meta name="author" content={site.name} />

	<!-- GEO méta tags -->
	<meta name="geo.region" content="FR-IDF" />
	<meta name="geo.placename" content="Palaiseau, Île-de-France, France" />
	<meta name="geo.position" content="48.7145;2.2457" />
	<meta name="ICBM" content="48.7145, 2.2457" />

	<!-- JSON-LD structured data -->
	{@html `<script type="application/ld+json">${JSON.stringify({
		"@context": "https://schema.org",
		"@type": "ProfessionalService",
		"@id": `${site.url}/#organisation`,
		"name": site.name,
		"alternateName": ["NDS", "Norbert Digital Services"],
		"url": site.url,
		"email": site.email,
		"telephone": site.phone,
		"logo": `${site.url}/images/logo.jpg`,
		"image": site.ogImage,
		"description": description,
		"priceRange": "€€",
		"address": {
			"@type": "PostalAddress",
			"streetAddress": "4 Rue Maurice Berteaux",
			"addressLocality": "Palaiseau",
			"postalCode": "91120",
			"addressRegion": "Île-de-France",
			"addressCountry": "FR"
		},
		"geo": {
			"@type": "GeoCoordinates",
			"latitude": "48.7145",
			"longitude": "2.2457"
		},
		"areaServed": [
			{ "@type": "Place", "name": "Monde entier" },
			{ "@type": "Country", "name": "Canada" },
			{ "@type": "Country", "name": "États-Unis" },
			{ "@type": "Country", "name": "Royaume-Uni" },
			{ "@type": "City", "name": "Paris" },
			{ "@type": "City", "name": "Palaiseau" },
			{ "@type": "AdministrativeArea", "name": "Essonne" },
			{ "@type": "AdministrativeArea", "name": "Yvelines" },
			{ "@type": "AdministrativeArea", "name": "Île-de-France" },
			{ "@type": "Country", "name": "France" },
			{ "@type": "Country", "name": "Belgique" },
			{ "@type": "Country", "name": "Suisse" },
			{ "@type": "Country", "name": "Luxembourg" },
			{ "@type": "Place", "name": "Afrique" },
			{ "@type": "Country", "name": "Monaco" },
			{ "@type": "Country", "name": "Haïti" },
			{ "@type": "Country", "name": "Maroc" },
			{ "@type": "Country", "name": "Algérie" },
			{ "@type": "Country", "name": "Tunisie" },
			{ "@type": "Country", "name": "Égypte" },
			{ "@type": "Country", "name": "Sénégal" },
			{ "@type": "Country", "name": "Côte d'Ivoire" },
			{ "@type": "Country", "name": "Cameroun" },
			{ "@type": "Country", "name": "Gabon" },
			{ "@type": "Country", "name": "Congo" },
			{ "@type": "Country", "name": "République démocratique du Congo" },
			{ "@type": "Country", "name": "Bénin" },
			{ "@type": "Country", "name": "Togo" },
			{ "@type": "Country", "name": "Mali" },
			{ "@type": "Country", "name": "Burkina Faso" },
			{ "@type": "Country", "name": "Niger" },
			{ "@type": "Country", "name": "Guinée" },
			{ "@type": "Country", "name": "Tchad" },
			{ "@type": "Country", "name": "Centrafrique" },
			{ "@type": "Country", "name": "Guinée équatoriale" },
			{ "@type": "Country", "name": "Mauritanie" },
			{ "@type": "Country", "name": "Nigeria" },
			{ "@type": "Country", "name": "Ghana" },
			{ "@type": "Country", "name": "Rwanda" },
			{ "@type": "Country", "name": "Burundi" },
			{ "@type": "Country", "name": "Kenya" },
			{ "@type": "Country", "name": "Madagascar" },
			{ "@type": "Country", "name": "Maurice" },
			{ "@type": "Country", "name": "Djibouti" },
			{ "@type": "Country", "name": "Comores" },
			{ "@type": "Country", "name": "Afrique du Sud" }
		],
		"hasOfferCatalog": {
			"@type": "OfferCatalog",
			"name": "Services digitaux",
			"itemListElement": [
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Développement Web", "description": "Création de sites et applications web sur mesure avec Svelte, SvelteKit, Django, FastAPI" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Application Mobile", "description": "Développement d'applications iOS et Android avec Flutter" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Intelligence Artificielle", "description": "Intégration IA, LLM, RAG, GPT pour automatiser et augmenter vos processus métier" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Automatisation n8n", "description": "Automatisation de workflows avec n8n, Python et des APIs tierces" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Data Engineering", "description": "Pipelines de données, PostgreSQL, MongoDB, traitement et visualisation" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Marketing Digital & Génération de Leads B2B B2C", "description": "Stratégies de génération de leads, SEO, campagnes digitales" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Design UI/UX", "description": "Conception d'interfaces modernes et expériences utilisateur optimisées" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vendia : agent commercial WhatsApp", "url": `${site.url}/vendia`, "description": "Chatbot WhatsApp Business qui répond aux clients 24h/24, établit des devis et encaisse les paiements" } },
				{ "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Carte de fidélité digitale", "description": "Création de cartes de fidélité dématérialisées Apple Wallet et Google Wallet pour fidéliser vos clients" } }
			]
		},
		"contactPoint": {
			"@type": "ContactPoint",
			"telephone": site.phone,
			"contactType": "customer service",
			"areaServed": "Worldwide",
			"availableLanguage": ["French", "English"]
		},
		"openingHoursSpecification": [{
			"@type": "OpeningHoursSpecification",
			"dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
			"opens": "09:00",
			"closes": "18:00"
		}],
		"knowsAbout": [
			"Création de site internet", "Site vitrine", "Site e-commerce", "Refonte de site web",
			"Application mobile iOS et Android", "Flutter", "SvelteKit",
			"Intelligence artificielle pour PME", "Chatbot IA", "Chatbot WhatsApp Business", "RAG", "Agents IA",
			"Automatisation n8n", "Make", "Automatisation des processus",
			"Référencement naturel SEO", "SEO local", "Google Business Profile", "GEO (ChatGPT, Gemini)",
			"Google Ads", "Meta Ads", "Marketing digital multicanal", "Génération de leads B2B et B2C",
			"Data engineering", "Web scraping", "Design UI/UX", "Carte de fidélité digitale"
		],
		"hasMap": "https://www.google.com/maps/search/?api=1&query=Norbert+Digital+Service",
		"sameAs": [site.socials.linkedin, site.socials.instagram, site.socials.facebook, site.socials.tiktok]
	})}</script>`}
	{@html `<script type="application/ld+json">${JSON.stringify({
		"@context": "https://schema.org",
		"@type": "WebSite",
		"@id": `${site.url}/#site`,
		"name": site.name,
		"alternateName": "NDS",
		"url": site.url,
		"inLanguage": "fr-FR",
		"publisher": { "@id": `${site.url}/#organisation` }
	})}</script>`}
</svelte:head>


<!-- Réponse immédiate au toucher : la barre avance pendant que la page suivante arrive -->
{#if navigating.to}<div class="nav-load" aria-hidden="true"></div>{/if}

<div class="min-h-screen flex flex-col">
	<TopBar />
	<Navbar />
	<main class="flex-grow" style="overflow-x: clip">
		{@render children()}
	</main>
	<Footer />
</div>

{#if ChayaComp}<ChayaComp />{/if}

<style>
	.nav-load { position: fixed; inset: 0 0 auto; height: 4px; z-index: 100; background: rgb(var(--lime)); transform-origin: left; animation: load 8s cubic-bezier(0.05, 0.7, 0.1, 1) both; }
	@keyframes load { from { transform: scaleX(0.08); } to { transform: scaleX(0.95); } }
</style>
