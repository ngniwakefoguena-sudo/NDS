<script lang="ts">
	import { track } from '$utils/track';

	/* Lecteur commun à toutes les vidéos : une image, un grand bouton, et la lecture démarre avec le son. */
	let { src, poster, label, en = false }: { src: string; poster: string; label: string; en?: boolean } = $props();
	let video: HTMLVideoElement;
	let state = $state<'idle' | 'loading' | 'on' | 'error'>('idle');

	function start() {
		// Une seule vidéo à la fois
		document.querySelectorAll('video').forEach((v) => { if (v !== video && !v.muted) v.pause(); });
		state = 'loading';
		video.muted = false;
		video.volume = 1;
		video.play().then(() => (state = 'on')).catch((e) => { if (e?.name !== 'AbortError') state = 'error'; });
		track('video_view', { video: src });
	}
</script>

<div class="vp">
	<!-- svelte-ignore a11y_media_has_caption -->
	<video bind:this={video} {src} playsinline preload="none" controls={state === 'on'} aria-label={label}
		onplay={() => document.querySelectorAll('video').forEach((v) => { if (v !== video && !v.muted) v.pause(); })}
		onerror={() => { if (state !== 'idle') state = 'error'; }} onended={() => { video.load(); state = 'idle'; }}></video>
	{#if state === 'idle' || state === 'loading'}
		<button type="button" onclick={start} aria-label="{en ? 'Play video' : 'Lire la vidéo'} : {label}" class:busy={state === 'loading'}>
			<img src={poster} alt="" loading="lazy" decoding="async" />
			<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8a.8.8 0 0 0-1.2.7z" fill="currentColor" /></svg></span>
		</button>
	{:else if state === 'error'}
		<p>{en ? 'The video could not start.' : 'La vidéo n’a pas pu démarrer.'} <a href={src} target="_blank" rel="noopener">{en ? 'Open it here' : 'Ouvrez-la ici'}</a></p>
	{/if}
</div>

<style>
	.vp { position: relative; width: 100%; height: 100%; background: #0b0c0b; }
	video { display: block; width: 100%; height: 100%; object-fit: contain; }
	button { position: absolute; inset: 0; width: 100%; padding: 0; border: 0; background: #0b0c0b; cursor: pointer; }
	img { display: block; width: 100%; height: 100%; object-fit: cover; }
	.play { position: absolute; left: 50%; top: 50%; width: 76px; height: 76px; margin: -38px; border-radius: 50%; display: grid; place-items: center; background: rgb(var(--lime)); color: rgb(var(--night)); transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }
	button:hover .play { transform: scale(1.1); }
	button:focus-visible { outline: 4px solid rgb(var(--lime)); outline-offset: -4px; }
	.busy .play { animation: pulse 0.9s ease-in-out infinite alternate; }
	@keyframes pulse { to { transform: scale(0.8); opacity: 0.6; } }
	p { position: absolute; inset: 0; margin: 0; padding: 1.5rem; display: grid; place-content: center; gap: 0.6rem; text-align: center; color: #fff; background: #0b0c0b; }
	p a { color: rgb(var(--lime)); font-weight: 650; text-decoration: underline; }
</style>
