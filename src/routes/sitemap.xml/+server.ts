import { getBlogPosts, getBlogPostsEn, getProjects } from '$lib/server/content';
import { modifiedOn } from '$lib/server/lastmod';
import { site } from '$lib/data/site';
import { servicePages } from '$lib/data/services';
import { translatedPages } from '$lib/i18n';

/**
 * Plan du site. <lastmod> est la vraie date de dernière modification de chaque page : c'est le signal
 * que Google utilise pour revenir lire les pages mises à jour. Ne jamais y mettre la date du jour.
 * (Google ignore <priority> et <changefreq>.)
 */
const pays = ['cameroun', 'cote-d-ivoire', 'senegal', 'gabon'];

// Données affichées par certaines pages, en plus de leur propre dossier dans src/routes
const data = {
	fr: 'src/lib/data/services.ts',
	en: 'src/lib/data/services.en.ts',
	home: 'src/lib/data/home.ts',
	pays: 'src/lib/data/pays.ts',
	faq: 'src/lib/data/faq.ts'
};

const staticPages: { path: string; sources: string[] }[] = [
	{ path: '/', sources: ['src/routes/+page.svelte', 'src/routes/+page.server.ts', data.home, 'src/lib/data/parcours.ts'] },
	{ path: '/agence-web', sources: ['src/routes/agence-web/', data.faq] },
	{ path: '/agence-web-afrique', sources: ['src/routes/agence-web-afrique/', data.faq] },
	...pays.map((c) => ({ path: `/agence-web-${c}`, sources: ['src/routes/agence-web-[pays]/', data.pays] })),
	{ path: '/agence-web-international', sources: ['src/routes/agence-web-international/', data.faq] },
	{ path: '/services', sources: ['src/routes/services/+page.svelte', data.fr] },
	{ path: '/vendia', sources: ['src/routes/vendia/', data.faq] },
	{ path: '/velume', sources: ['src/routes/velume/', data.faq] },
	{ path: '/studconnect', sources: ['src/routes/studconnect/', data.faq] },
	{ path: '/projects', sources: ['src/routes/projects/+page.svelte', 'content/projects/'] },
	{ path: '/blog', sources: ['src/routes/blog/+page.svelte', 'content/blog/'] },
	{ path: '/about', sources: ['src/routes/about/', 'content/about.json'] },
	{ path: '/contact', sources: ['src/routes/contact/'] },
	{ path: '/estimation', sources: ['src/routes/estimation/'] }
];

/** Fichiers sources d'une page anglaise. */
function sourcesEn(path: string): string[] {
	if (path === '/en') return ['src/routes/en/+page.svelte', data.home, 'src/lib/data/parcours.ts'];
	if (path === '/en/services') return ['src/routes/en/services/+page.svelte', data.en];
	if (path.startsWith('/en/services/')) return ['src/routes/en/services/[slug]/', data.en];
	if (path === '/en/projects') return ['src/routes/en/projects/+page.svelte', 'content/projects/'];
	if (path.startsWith('/en/projects/')) return ['src/routes/en/projects/[slug]/', `content/projects/${path.split('/').pop()}.json`];
	if (path === '/en/blog') return ['src/routes/en/blog/+page.svelte', 'content/blog-en/'];
	if (path === '/en/vendia' || path === '/en/velume' || path === '/en/studconnect') return [`src/routes${path}/`, data.faq];
	return [`src/routes${path}/`];
}

const entry = (path: string, lastmod?: string) => `
  <url>
    <loc>${site.url}${path}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`;

export async function GET() {
	const urls = [
		...staticPages.map((p) => entry(p.path, modifiedOn(...p.sources))),
		...servicePages.map((s) => entry(`/services/${s.page.slug}`, modifiedOn('src/routes/services/[slug]/', data.fr))),
		...translatedPages.map(([, en]) => entry(en, modifiedOn(...sourcesEn(en)))),
		...getProjects().map((p) => entry(`/projects/${p.slug}`, modifiedOn('src/routes/projects/[slug]/', `content/projects/${p.slug}.json`))),
		...getBlogPostsEn().map((p) => entry(`/en/blog/${p.slug}`, p.modified)),
		...getBlogPosts().map((p) => entry(`/blog/${p.slug}`, p.modified))
	];

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'max-age=3600'
		}
	});
}
