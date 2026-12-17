declare module 'virtual:git-dates' {
	/** Chemin du fichier → date de sa dernière modification (AAAA-MM-JJ). */
	const dates: Record<string, string>;
	export default dates;
}
