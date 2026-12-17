/** Lance une vidéo (muette) quand elle est visible, la met en pause sinon. Évite de charger la vidéo au chargement de la page. */
export function playInView(video: HTMLVideoElement) {
	const io = new IntersectionObserver(
		(entries) => {
			for (const e of entries) {
				if (e.isIntersecting) video.play().catch(() => {});
				else video.pause();
			}
		},
		{ threshold: 0.5 }
	);
	io.observe(video);
	return { destroy: () => io.disconnect() };
}

/** Image d'attente d'une vidéo chargée seulement à l'approche de l'écran. */
export function lazyPoster(video: HTMLVideoElement, src: string) {
	const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { video.poster = src; io.disconnect(); } }, { rootMargin: '600px' });
	io.observe(video);
	return { destroy: () => io.disconnect() };
}
