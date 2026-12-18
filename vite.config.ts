import { execFileSync } from 'node:child_process';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';

/**
 * Date réelle de la dernière modification de chaque fichier de contenu, lue dans l'historique Git au moment du build.
 * Le plan du site s'en sert pour <lastmod> : Google ne tient compte de cette date que si elle est exacte.
 * Si l'historique est absent ou incomplet, la table est vide et le plan du site n'affiche pas de date inventée.
 */
function gitDates(): Plugin {
	const id = 'virtual:git-dates';
	const read = (): Record<string, string> => {
		const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
		try {
			if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') throw new Error('historique Git incomplet');
			const dates: Record<string, string> = {};
			let date = '';
			const log = git('-c', 'core.quotepath=false', 'log', '--format=@%cs', '--name-only', '--', 'content', 'src/routes', 'src/lib/data');
			for (const line of log.split('\n')) {
				if (line.startsWith('@')) date = line.slice(1);
				else if (line && !dates[line]) dates[line] = date; // du plus récent au plus ancien
			}
			return dates;
		} catch (e) {
			console.warn('[git-dates] dates de modification indisponibles :', e instanceof Error ? e.message : e);
			return {};
		}
	};
	return {
		name: 'git-dates',
		resolveId: (source) => (source === id ? '\0' + id : undefined),
		load: (source) => (source === '\0' + id ? `export default ${JSON.stringify(read())}` : undefined)
	};
}

/**
 * Chaque page ne télécharge que son propre code (trois fois moins qu'avant). Les petits morceaux partagés sont regroupés
 * en deux fichiers : peu de fichiers par page, car le moteur de rendu de Google a un budget limité.
 */
const groupes = [
	{ name: 'socle', test: /node_modules[\\/]/, priority: 20 },
	{ name: 'commun', test: /[\\/]src[\\/]lib[\\/]/, minShareCount: 12, priority: 10 }
];

export default defineConfig({
	plugins: [gitDates(), tailwindcss(), sveltekit()],
	environments: { client: { build: { rolldownOptions: { output: { codeSplitting: { groups: groupes } } } } } }
});
