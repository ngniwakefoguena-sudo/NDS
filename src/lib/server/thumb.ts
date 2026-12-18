import { existsSync } from 'node:fs';

/** Petite version de la couverture (créée par scripts/vignettes.py). Si elle manque, on garde la grande image. */
export function thumb(cover: string): string {
	if (!cover?.startsWith('/images/')) return cover;
	const small = `/images/vignettes/${cover.slice('/images/'.length).replace(/\.[^.]+$/, '').replaceAll('/', '_')}.webp`;
	return existsSync(`static${small}`) ? small : cover;
}
