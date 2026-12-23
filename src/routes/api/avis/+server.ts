export const prerender = false;

import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

/* Avis Google en direct, lus sur la fiche Norbert Digital Service avec l'API Google Places.
   Il faut la variable GOOGLE_PLACES_API_KEY dans Netlify (et, si on la connaît, GOOGLE_PLACE_ID).
   Sans clé, ou si Google ne répond pas, le site garde les avis recopiés dans $lib/data/avis.
   Le résultat est gardé 6 h (sur le serveur et dans le cache Netlify) pour limiter les appels payants. */

type Out = { ok: boolean; rating?: number; count?: number; url?: string; reviews?: { name: string; rating: number; text: string; time: string }[] };
let memo: { at: number; data: Out } | null = null;
const TTL = 6 * 3600 * 1000;
const FIELDS = 'id,rating,userRatingCount,googleMapsUri,reviews';

async function load(): Promise<Out> {
	const key = env.GOOGLE_PLACES_API_KEY;
	if (!key) return { ok: false };
	const h = { 'X-Goog-Api-Key': key, 'Content-Type': 'application/json' };
	let place: any;
	if (env.GOOGLE_PLACE_ID) {
		const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(env.GOOGLE_PLACE_ID)}?languageCode=fr&reviewsSort=newest`, { headers: { ...h, 'X-Goog-FieldMask': FIELDS } });
		if (!r.ok) return { ok: false };
		place = await r.json();
	} else {
		const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
			method: 'POST',
			headers: { ...h, 'X-Goog-FieldMask': FIELDS.split(',').map((f) => 'places.' + f).join(',') },
			body: JSON.stringify({ textQuery: 'Norbert Digital Service', languageCode: 'fr', pageSize: 1 })
		});
		if (!r.ok) return { ok: false };
		place = (await r.json()).places?.[0];
	}
	if (!place?.reviews?.length) return { ok: false };
	return {
		ok: true,
		rating: place.rating,
		count: place.userRatingCount,
		url: place.googleMapsUri,
		reviews: place.reviews
			.map((v: any) => ({
				name: v.authorAttribution?.displayName ?? 'Client Google',
				rating: v.rating ?? 5,
				text: (v.originalText?.text ?? v.text?.text ?? '').replace(/\*\*/g, ''),
				time: v.publishTime ?? ''
			}))
			.filter((v: { text: string }) => v.text.trim())
			.sort((a: { time: string }, b: { time: string }) => b.time.localeCompare(a.time))
	};
}

export async function GET() {
	if (!memo || Date.now() - memo.at > TTL) {
		try { memo = { at: Date.now(), data: await load() }; }
		catch { memo = { at: Date.now() - TTL + 600_000, data: { ok: false } }; } // nouvel essai dans 10 min
	}
	return json(memo.data, {
		headers: {
			'Cache-Control': 'public, max-age=600',
			'Netlify-CDN-Cache-Control': memo.data.ok ? 'public, s-maxage=21600, stale-while-revalidate=86400, durable' : 'public, s-maxage=300'
		}
	});
}
