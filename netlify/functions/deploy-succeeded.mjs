/**
 * Netlify lance automatiquement cette fonction après chaque mise en production réussie.
 *
 * Elle lit le plan du site (sitemap.xml) et envoie toutes ses adresses à IndexNow,
 * qui prévient Bing, Yandex, Seznam, Naver, etc. que des pages sont nouvelles ou ont changé.
 * (Google n'utilise pas IndexNow : pour Google, c'est la Search Console et le sitemap.)
 *
 * La clé IndexNow est le fichier static/<clé>.txt, publié à la racine du site.
 * Si vous changez de clé, changez les deux en même temps.
 */
const SITE = 'https://norbertdigitalservice.fr';
const KEY = 'e4b555109dd97fbffbf7b4ab72edf1de';

export const handler = async (event) => {
	let payload = {};
	try {
		payload = JSON.parse(event.body || '{}').payload || {};
	} catch {
		/* on continue avec les valeurs par défaut */
	}
	// Seulement pour le vrai site, pas pour les aperçus de branche.
	if (payload.context && payload.context !== 'production') {
		return { statusCode: 200, body: `Ignoré (contexte ${payload.context})` };
	}

	try {
		const res = await fetch(`${SITE}/sitemap.xml`, { headers: { 'Cache-Control': 'no-cache' } });
		if (!res.ok) return { statusCode: 200, body: `Sitemap illisible (${res.status})` };
		const xml = await res.text();
		const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
		if (!urlList.length) return { statusCode: 200, body: 'Aucune adresse dans le sitemap' };

		const r = await fetch('https://api.indexnow.org/indexnow', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
			body: JSON.stringify({
				host: new URL(SITE).host,
				key: KEY,
				keyLocation: `${SITE}/${KEY}.txt`,
				urlList
			})
		});
		const msg = `IndexNow : ${urlList.length} adresses envoyées, réponse ${r.status}`;
		console.log(msg);
		return { statusCode: 200, body: msg };
	} catch (err) {
		console.error('IndexNow : échec', err);
		return { statusCode: 200, body: 'Échec IndexNow' };
	}
};
