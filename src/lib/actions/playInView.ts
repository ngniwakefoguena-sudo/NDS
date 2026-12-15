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
