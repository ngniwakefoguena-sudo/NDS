import { json } from '@sveltejs/kit';
import { chayaBase } from '$lib/server/chayaBase';

/** Tout ce que Chaya sait, en fichier statique : elle répond même sans service d'IA. */
export const prerender = true;
export const GET = () => json(chayaBase());
