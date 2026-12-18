import { getBlogPostEn as getBlogPost, getBlogPostsEn as getBlogPosts, type BlogPost } from '$lib/server/content';
import { error } from '@sveltejs/kit';
import { getServiceEn } from '$lib/data/services.en';
import { marked } from 'marked';
import { thumb } from '$lib/server/thumb';
import { insertFormCta } from '$lib/server/blogCta';
import { extractFaq, faqJsonLd } from '$lib/server/faq';

// Extension pour centrer du texte : :::center ... :::
const centerExtension = {
	name: 'center',
	level: 'block' as const,
	start: (src: string) => src.indexOf(':::center'),
	tokenizer(src: string) {
		const match = src.match(/^:::center\n([\s\S]*?)\n:::/);
		if (match) {
			return { type: 'center', raw: match[0], text: match[1].trim() };
		}
	},
	renderer(token: { text: string }) {
		return `<div style="text-align:center">${marked.parse(token.text, { async: false })}</div>`;
	}
};

marked.use({ extensions: [centerExtension] });

// Mots trop courants pour indiquer que deux articles parlent du même sujet
const STOP = new Set(['the', 'and', 'for', 'your', 'with', 'how', 'what', 'why', 'that', 'this', 'from', 'are', 'guide', 'complete', '2025', '2026', 'business', 'businesses', 'agency']);

function keywords(post: BlogPost): Set<string> {
	const text = [post.title, ...(post.tags ?? [])].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
	return new Set(text.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)));
}

/** Les 3 articles qui partagent le plus de mots-clés avec l'article courant (maillage interne). */
function relatedPosts(post: BlogPost) {
	const mine = keywords(post);
	return getBlogPosts()
		.filter((p) => p.slug !== post.slug)
		.map((p) => ({ p, score: [...keywords(p)].filter((w) => mine.has(w)).length }))
		.sort((a, b) => b.score - a.score || new Date(b.p.date).getTime() - new Date(a.p.date).getTime())
		.slice(0, 3)
		.map(({ p }) => ({ slug: p.slug, title: p.title, summary: p.summary, cover: thumb(p.cover), date: p.date }));
}

function relatedService(post: BlogPost & { service?: string }) {
	const s = post.service ? getServiceEn(post.service) : null;
	return s ? { slug: s.page.slug, name: s.page.h1 } : null;
}

export const entries = () => getBlogPosts().map((p) => ({ slug: p.slug }));

export async function load({ params }) {
	const post = getBlogPost(params.slug);
	if (!post) throw error(404, 'Article not found');
	if (post.publish_date && new Date(post.publish_date) > new Date()) throw error(404, 'Article not found');

	const words = post.body.replace(/[#*`\[\]()!>_~]/g, '').split(/\s+/).filter(Boolean).length;
	const readingTime = Math.max(1, Math.ceil(words / 200));

	// Le titre de l'article est déjà le seul <h1> de la page : les titres « # » du contenu deviennent des <h2>
	const body = post.body.replace(/^# /gm, '## ');

	// Le texte brut n'est pas envoyé : il ferait doublon avec le HTML
	const { body: _brut, ...infos } = post;
	return { post: { ...infos, html: insertFormCta(await marked.parse(body), 'en', post.title), readingTime }, related: relatedPosts(post), faqLd: faqJsonLd(extractFaq(post.body)), service: relatedService(post) };
}
