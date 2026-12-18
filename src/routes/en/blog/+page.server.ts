import { getBlogPostsEn } from '$lib/server/content';
import { thumb } from '$lib/server/thumb';

// Uniquement ce que la liste affiche : envoyer le texte complet de chaque article rendait la page très lourde
export function load() {
	return {
		posts: getBlogPostsEn().map((p) => ({ slug: p.slug, title: p.title, date: p.date, summary: p.summary, tags: p.tags, cover: thumb(p.cover) }))
	};
}
