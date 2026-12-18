/** Animations : actives par défaut. Si le téléphone demande de les réduire, elles attendent un clic sur « Activer les animations » (choix retenu). */
const browser = typeof window !== 'undefined';
const reduced = browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saved = () => { try { return localStorage.getItem('nds-anim') === '1'; } catch { return false; } };
let on = $state(!reduced || (browser && saved()));

export const anim = {
	reduced,
	get on() { return on; },
	enable() {
		on = true;
		document.documentElement.dataset.anim = 'on';
		try { localStorage.setItem('nds-anim', '1'); } catch { /* navigation privée */ }
	}
};
