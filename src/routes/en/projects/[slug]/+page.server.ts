import { getProject, getProjects } from '$lib/server/content';
import { servicesEn } from '$lib/data/services.en';
import { serviceSlugEn } from '$lib/i18n';
import { error } from '@sveltejs/kit';

/** French service slug for each project category (same mapping as the French pages). */
const serviceByCategory: Record<string, string> = {
	fullstack: 'creation-site-web',
	mobile: 'application-mobile',
	ai: 'intelligence-artificielle',
	data: 'data-engineering',
	cat_data: 'data-engineering'
};

export const entries = () => getProjects().map((p) => ({ slug: p.slug }));

export function load({ params }) {
	const project = getProject(params.slug);
	if (!project) throw error(404, 'Project not found');

	const enSlug = serviceSlugEn[serviceByCategory[project.category] ?? 'creation-site-web'];
	const sp = servicesEn.find((s) => s.page.slug === enSlug);
	const service = sp
		? { slug: sp.page.slug, name: sp.page.h1, intro: sp.page.intro[1] ?? sp.page.intro[0], includes: sp.page.includes.slice(0, 4) }
		: null;

	const others = getProjects()
		.filter((p) => p.slug !== project.slug)
		.sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
		.slice(0, 3)
		.map((p) => ({ slug: p.slug, title: p.title, tagline_en: p.tagline_en }));

	return { project, service, articles: [], others };
}
