<script lang="ts">
	import { avis, GOOGLE_FICHE, NOTE } from '$lib/data/avis';
	import { anim } from '$lib/anim.svelte';

	/* Avis clients réels, repris de la fiche Google. Présentés en pile de cartes :
	   une carte devant, les autres dépassent derrière. La pile tourne seule toutes les 5 s
	   (si les animations sont actives), au clic sur les points ou en glissant du doigt. */
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const en = $derived(lang === 'en');
	type Item = { name: string; date: string; dateEn: string; text: string; rating?: number };
	let list = $state<Item[]>(avis);
	let note = $state({ ...NOTE, url: GOOGLE_FICHE });
	const n = $derived(list.length);
	let cur = $state(0);
	let pause = $state(false);
	let seen = $state(false);
	let root: HTMLElement;
	let x0 = 0;

	const pos = (i: number) => (i - cur + n) % n;
	const go = (d: number) => (cur = (cur + d + n) % n);

	/* Les avis affichés au chargement sont ceux recopiés dans le site ; dès que Google répond,
	   on les remplace par les avis en direct de la fiche (nouveaux avis compris). */
	const month = (t: string, l: string) => { try { return new Date(t).toLocaleDateString(l, { month: 'long', year: 'numeric' }); } catch { return ''; } };
	$effect(() => {
		fetch('/api/avis').then((r) => r.json()).then((d) => {
			if (!d?.ok || !d.reviews?.length) return;
			list = d.reviews.map((v: { name: string; text: string; time: string; rating: number }) => ({ name: v.name, text: v.text, rating: v.rating, date: month(v.time, 'fr-FR'), dateEn: month(v.time, 'en-GB') }));
			const r = Number(d.rating ?? 5);
			note = { value: r.toFixed(1).replace('.', ','), valueEn: r.toFixed(1), count: d.count ?? list.length, url: d.url ?? GOOGLE_FICHE };
			cur = 0;
		}).catch(() => {});
	});
	$effect(() => {
		const io = new IntersectionObserver((es) => (seen = es.some((e) => e.isIntersecting)), { threshold: 0.3 });
		io.observe(root);
		return () => io.disconnect();
	});
	$effect(() => {
		if (!anim.on || !seen || pause) return;
		const t = setInterval(() => !document.hidden && go(1), 5000);
		return () => clearInterval(t);
	});
</script>

<section class="av" class:go={anim.on} class:seen aria-labelledby="avis-title" bind:this={root}>
	<div class="in">
		<div class="head">
			<h2 id="avis-title">{en ? 'What our clients say' : 'Ce que disent nos clients'}</h2>
			<a class="badge" href={note.url} target="_blank" rel="noopener">
				<svg class="g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.2-8.5 2.2-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>
				<span class="score"><b>{en ? note.valueEn : note.value}</b><span class="stars" aria-hidden="true">★★★★★</span></span>
				<span class="cnt">{en ? `${note.count} Google reviews` : `${note.count} avis Google`}</span>
			</a>
			{#if en}<p class="lang">Reviews are shown in their original language (French).</p>{/if}
		</div>

		<div class="stage" onmouseenter={() => (pause = true)} onmouseleave={() => (pause = false)}
			ontouchstart={(e) => { pause = true; x0 = e.touches[0].clientX; }}
			ontouchend={(e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); pause = false; }}
			role="region" aria-roledescription="carrousel" aria-label={en ? 'Client reviews' : 'Avis clients'}>
			<div class="deck">
				{#each list as a, i (a.name)}
					{@const k = pos(i)}
					<figure style="--k:{k}" class:front={k === 0} aria-hidden={k !== 0} inert={k !== 0}>
						<span class="stars" role="img" aria-label={en ? `${a.rating ?? 5} stars out of 5` : `${a.rating ?? 5} étoiles sur 5`}>{'★'.repeat(a.rating ?? 5)}<span class="off">{'★'.repeat(5 - (a.rating ?? 5))}</span></span>
						<blockquote lang="fr"><p>{a.text}</p></blockquote>
						<figcaption>
							<span class="ini" aria-hidden="true">{a.name[0].toUpperCase()}</span>
							<span><strong>{a.name}</strong>{en ? `Google review, ${a.dateEn}` : `Avis Google, ${a.date}`}</span>
							{#if a.text.length > 220}<a href={note.url} target="_blank" rel="noopener">{en ? 'Read in full' : 'Lire en entier'}</a>{/if}
						</figcaption>
					</figure>
				{/each}
			</div>
			<div class="nav">
				<button type="button" onclick={() => go(-1)} aria-label={en ? 'Previous review' : 'Avis précédent'}>‹</button>
				{#each list as a, i (a.name)}
					<button type="button" class="dot" class:on={i === cur} onclick={() => (cur = i)} aria-label={(en ? 'Review by ' : 'Avis de ') + a.name} aria-current={i === cur}></button>
				{/each}
				<button type="button" onclick={() => go(1)} aria-label={en ? 'Next review' : 'Avis suivant'}>›</button>
			</div>
		</div>
	</div>
</section>

<style>
	.av { padding: 3.5rem 1.25rem; background: rgb(246 247 243); color: rgb(var(--night)); overflow: hidden; }
	.in { max-width: 64rem; margin: 0 auto; display: grid; gap: 1.6rem; align-items: center; }
	h2 { font-size: clamp(1.4rem, 2vw, 1.85rem); font-weight: 650; letter-spacing: -0.03em; line-height: 1.12; margin: 0 0 1rem; }
	.badge { display: inline-flex; align-items: center; gap: 0.75rem; padding: 0.7rem 1.1rem 0.7rem 0.8rem; border-radius: 999px; background: #fff; border: 1px solid rgb(14 15 14 / 0.1); color: inherit; text-decoration: none; box-shadow: 0 10px 26px -16px rgb(14 15 14 / 0.35); transition: transform 0.25s, box-shadow 0.25s; }
	.badge:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -16px rgb(14 15 14 / 0.4); }
	.g { width: 1.9rem; height: 1.9rem; flex: none; }
	.score { display: flex; align-items: baseline; gap: 0.4rem; }
	.score b { font-size: 1.5rem; letter-spacing: -0.03em; }
	.stars { color: #e8a200; letter-spacing: 0.08em; }
	.off { color: rgb(14 15 14 / 0.15); }
	.cnt { font-size: 0.9rem; color: #4a5046; border-left: 1px solid rgb(14 15 14 / 0.15); padding-left: 0.75rem; }
	.lang { margin: 0.7rem 0 0; font-size: 0.82rem; color: #5a6056; }

	.stage { display: grid; gap: 1rem; }
	.deck { position: relative; height: 15.5rem; perspective: 1000px; }
	figure {
		position: absolute; inset: 0; margin: 0; padding: 1.3rem 1.4rem 1.1rem; border-radius: 1.3rem; background: #fff;
		border: 1px solid rgb(14 15 14 / 0.08); display: flex; flex-direction: column; gap: 0.6rem;
		box-shadow: 0 18px 40px -24px rgb(14 15 14 / 0.35);
		transform: translate3d(calc(var(--k) * 14px), calc(var(--k) * -12px), calc(var(--k) * -60px)) rotate(calc(var(--k) * 2.2deg));
		opacity: calc(1 - var(--k) * 0.28); z-index: calc(10 - var(--k));
	}
	figure:not(.front) { pointer-events: none; }
	figure > * { transition: opacity 0.35s; }
	figure:not(.front) > * { opacity: 0; }
	.go figure { transition: transform 0.7s cubic-bezier(0.25, 1.1, 0.35, 1), opacity 0.5s; }
	.go.seen figure.front { animation: land 0.7s cubic-bezier(0.25, 1.1, 0.35, 1); }
	@keyframes land { from { transform: translate3d(-30px, 18px, 40px) rotate(-4deg); } }
	blockquote { margin: 0; flex: 1; min-height: 0; overflow: hidden; }
	blockquote p { margin: 0; line-height: 1.55; white-space: pre-line; display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
	figcaption { display: flex; align-items: center; gap: 0.65rem; font-size: 0.85rem; color: #5a6056; }
	figcaption strong { display: block; color: rgb(var(--night)); font-size: 0.93rem; }
	figcaption a { margin-left: auto; font-weight: 650; color: #3f6b00; white-space: nowrap; }
	.ini { width: 2.1rem; height: 2.1rem; border-radius: 50%; display: grid; place-items: center; flex-shrink: 0; background: rgb(var(--lime)); color: rgb(var(--night)); font-weight: 700; }

	.nav { display: flex; align-items: center; justify-content: center; gap: 0.5rem; }
	.nav button { border: 0; background: none; cursor: pointer; color: rgb(var(--night)); font-size: 1.5rem; line-height: 1; width: 2.4rem; height: 2.4rem; border-radius: 50%; }
	.nav button:hover { background: rgb(14 15 14 / 0.06); }
	.nav .dot { width: 0.6rem; height: 0.6rem; padding: 0; background: rgb(14 15 14 / 0.2); transition: width 0.3s, background 0.3s; border-radius: 999px; }
	.nav .dot.on { width: 1.6rem; background: rgb(var(--night)); }
	.nav button:focus-visible { outline: 2px solid #3f6b00; outline-offset: 2px; }

	@media (min-width: 860px) {
		.av { padding: 4rem 2rem; }
		.in { grid-template-columns: 0.8fr 1.2fr; gap: 3rem; }
		.deck { height: 14rem; }
	}
</style>
