import { servicePages, process } from '$lib/data/services';
import { servicesEn } from '$lib/data/services.en';
import { finder } from '$lib/data/finder';
import * as faq from '$lib/data/faq';
import { getBlogPosts } from '$lib/server/content';
import type { Base, Knowledge, Svc } from '$lib/chaya/moteur';

/** Rassemble les services, prix, questions fréquentes et articles du site pour Chaya. */
const ids: Record<string, string> = {
	'creation-site-web': 'site', 'application-mobile': 'app', 'design-ui-ux': 'design', 'backend-api': 'api', 'marketing-digital-seo': 'seo',
	'generation-de-leads': 'leads', 'intelligence-artificielle': 'ia', 'automatisation-n8n': 'auto', 'data-engineering': 'data', formation: 'formation'
};

function knowledge(lang: 'fr' | 'en'): Knowledge {
	const en = lang === 'en';
	const base = en ? '/en' : '';
	const items = finder[lang].flatMap((g) => g.items);
	const pages = en
		? servicesEn.map((s) => ({ key: s.page.frSlug, slug: s.page.slug, p: s.page as { intro: string[]; includes: { title: string; text: string }[]; faq: { q: string; a: string }[]; forWho: string[] }, pricing: undefined as string[] | undefined }))
		: servicePages.map((s) => ({ key: s.page.slug, slug: s.page.slug, p: s.page, pricing: s.page.pricing?.text }));
	const services: Svc[] = pages.map(({ key, slug, p, pricing }) => {
		const it = items.find((x) => x.href === `${base}/services/${slug}`)!;
		return { id: ids[key], name: it.name, url: it.href, price: it.price, text: it.text, intro: p.intro[p.intro.length - 1], includes: p.includes.map((i) => i.title), pricing };
	});
	const prod = (id: 'vendia' | 'velume' | 'studconnect', qa: { q: string; a: string }[]): Svc => {
		const it = items.find((x) => x.href === `${base}/${id}`)!;
		return { id, name: it.name, url: it.href, price: it.price, text: it.text, intro: qa[0].a, includes: [] };
	};
	const v = en ? faq.vendiaEn : faq.vendiaFr;
	const l = en ? faq.velumeEn : faq.velumeFr;
	const sc = en ? faq.studconnectEn : faq.studconnectFr;
	services.push(prod('vendia', v), prod('velume', l), prod('studconnect', sc));
	const qa = [
		...pages.flatMap(({ key, p }) => p.faq.map((f) => ({ ...f, s: ids[key] }))),
		...v.map((f) => ({ ...f, s: 'vendia' })),
		...l.map((f) => ({ ...f, s: 'velume' })),
		...sc.map((f) => ({ ...f, s: 'studconnect' })),
		...(en ? [] : [...faq.agenceFr, ...faq.afriqueFr, ...faq.internationalFr])
	];
	const seen = new Set<string>();
	return {
		services,
		qa: qa.filter((f) => !seen.has(f.q) && seen.add(f.q)),
		articles: en ? [] : getBlogPosts().map((p) => ({ t: p.title, u: `/blog/${p.slug}` })),
		steps: en ? [] : process.map((p) => p.title)
	};
}

export const chayaBase = (): Base => ({ fr: knowledge('fr'), en: knowledge('en') });
