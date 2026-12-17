<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/data/site';
	import { alternatesFor, isEn } from '$lib/i18n';

	interface Props {
		/** Titre de la page (sans le nom du site, il est ajouté automatiquement). Laisser vide pour l'accueil. */
		title?: string;
		/** Titre complet pour Google (remplace « titre | nom du site »). Utile pour garder un titre court (≈ 60 caractères). */
		seoTitle?: string;
		description: string;
		/** Image de partage (chemin relatif ou URL absolue). */
		image?: string;
		type?: 'website' | 'article';
		publishedTime?: string;
		noindex?: boolean;
		/** Données structurées supplémentaires propres à la page (schema.org). */
		jsonLd?: Record<string, unknown> | Record<string, unknown>[];
	}

	let { title, seoTitle, description, image, type = 'website', publishedTime, noindex = false, jsonLd }: Props = $props();

	const absolute = (src: string) => (src.startsWith('http') ? src : `${site.url}${src.startsWith('/') ? '' : '/'}${src}`);

	const en = $derived(isEn(page.url.pathname));
	const alt = $derived(alternatesFor(page.url.pathname));
	/** Google affiche ~60 caractères : on n'ajoute le nom de la marque que s'il reste de la place (Google l'affiche déjà au-dessus du titre). */
	const withBrand = (t: string) => (t.length + site.name.length + 3 <= 65 ? `${t} | ${site.name}` : t);
	const fullTitle = $derived(seoTitle ? seoTitle : title ? withBrand(title) : en ? `${site.name} | Web, Mobile & AI Agency` : `${site.name} | Agence Web, Mobile & IA`);
	/** Description coupée proprement (Google n'en affiche qu'environ 155 caractères). */
	const metaDescription = $derived(
		description && description.length > 160 ? description.slice(0, 157).replace(/[\s,;:.!?–-]+\S*$/, '') + '…' : description
	);
	// URL canonique toujours sur le domaine principal, sans paramètres ni slash final :
	// évite que les copies *.vercel.app / *.netlify.app ou les URLs avec ?utm=… soient vues comme du contenu dupliqué.
	const canonical = $derived(`${site.url}${page.url.pathname === '/' ? '/' : page.url.pathname.replace(/\/$/, '')}`);
	/** Image d'aperçu (WhatsApp, Facebook, LinkedIn…) : celle de la page, sinon celle de la langue. */
	const ogImage = $derived(absolute(image ?? (en ? '/images/og/accueil-en.jpg' : '/images/og/accueil.jpg')));
	const ogCard = $derived(ogImage.includes('/images/og/'));
	const ldJson = $derived(jsonLd ? JSON.stringify(jsonLd).replace(/</g, '\\u003c') : '');
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={metaDescription} />
	<link rel="canonical" href={canonical} />
	{#if alt}
		<link rel="alternate" hreflang="fr" href={`${site.url}${alt.fr}`} />
		<link rel="alternate" hreflang="en" href={`${site.url}${alt.en}`} />
		<link rel="alternate" hreflang="x-default" href={`${site.url}${alt.en}`} />
	{/if}
	{#if noindex}<meta name="robots" content="noindex, follow" />{/if}

	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={metaDescription} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	{#if ogCard}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	<meta property="og:image:alt" content={title ?? site.name} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content={en ? 'en_US' : 'fr_FR'} />
	{#if publishedTime}<meta property="article:published_time" content={publishedTime} />{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={metaDescription} />
	<meta name="twitter:image" content={ogImage} />

	{#if ldJson}{@html `<script type="application/ld+json">${ldJson}</script>`}{/if}
</svelte:head>
