import dates from 'virtual:git-dates';

/** Date la plus récente parmi des dates AAAA-MM-JJ (les valeurs absentes sont ignorées). */
export const latest = (...list: (string | undefined)[]): string | undefined =>
	list.filter((d): d is string => !!d).map((d) => d.slice(0, 10)).sort().at(-1);

/**
 * Dernière modification réelle d'une page d'après ses fichiers sources.
 * Un chemin terminé par « / » désigne tout un dossier (sous-dossiers compris).
 */
export const modifiedOn = (...paths: string[]): string | undefined =>
	latest(...paths.flatMap((p) => (p.endsWith('/') ? Object.keys(dates).filter((f) => f.startsWith(p)).map((f) => dates[f]) : [dates[p]])));
