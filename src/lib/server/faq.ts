/**
 * Extrait la FAQ d'un article pour les données structurées Google (FAQPage).
 * La FAQ est une section « ## Frequently asked questions », « ## Questions fréquentes » ou « ## FAQ »,
 * où chaque question est un titre « ### » suivi de sa réponse.
 */
export interface FaqItem {
	question: string;
	answer: string;
}

const FAQ_HEADING = /^##\s+(frequently asked questions|questions fr[ée]quentes|faq)\s*$/im;

function plain(md: string): string {
	return md
		.replace(/!\[[^\]]*\]\([^)]*\)/g, '')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[*_`>#]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

export function extractFaq(body: string): FaqItem[] {
	const start = body.search(FAQ_HEADING);
	if (start === -1) return [];
	const rest = body.slice(start).split('\n').slice(1).join('\n');
	// La section s'arrête au prochain titre « ## »
	const end = rest.search(/^##\s/m);
	const section = end === -1 ? rest : rest.slice(0, end);

	return section
		.split(/^###\s+/m)
		.slice(1)
		.map((block) => {
			const [q, ...a] = block.split('\n');
			return { question: plain(q), answer: plain(a.join('\n')) };
		})
		.filter((f) => f.question && f.answer);
}

export function faqJsonLd(faq: FaqItem[]) {
	if (!faq.length) return null;
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faq.map((f) => ({
			'@type': 'Question',
			name: f.question,
			acceptedAnswer: { '@type': 'Answer', text: f.answer }
		}))
	};
}
