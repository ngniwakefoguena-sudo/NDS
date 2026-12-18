<script lang="ts">
	import { ArrowRight, ArrowLeft, Check, CircleCheck, MessageCircle } from 'lucide-svelte';
	import { site } from '$lib/data/site';
	import { track } from '$utils/track';

	let { lang = 'fr' }: { lang?: 'fr' | 'en' } = $props();
	const en = lang === 'en';
	const t = (fr: string, e: string) => (en ? e : fr);

	/* Fourchettes indicatives en euros (bas, haut). Le minimum d'un projet est 1 500 €. */
	const types = [
		{ id: 'vitrine', fr: 'Site vitrine', en: 'Business website', lo: 1500, hi: 3000, svc: 'Développement Web' },
		{ id: 'boutique', fr: 'Boutique en ligne', en: 'Online store', lo: 2500, hi: 6000, svc: 'Développement Web' },
		{ id: 'mobile', fr: 'Application mobile', en: 'Mobile app', lo: 3000, hi: 10000, svc: 'Application Mobile' },
		{ id: 'webapp', fr: 'Application web sur mesure', en: 'Custom web app', lo: 3500, hi: 12000, svc: 'Développement Web' },
		{ id: 'ia', fr: 'Chatbot IA ou automatisation', en: 'AI chatbot or automation', lo: 5000, hi: 12000, svc: 'Intelligence Artificielle' },
		{ id: 'seo', fr: 'Référencement Google (SEO)', en: 'Google SEO', lo: 5000, hi: 9000, svc: 'Marketing Digital & SEO' }
	];
	const sizes = [
		{ id: 's', fr: 'Petit', en: 'Small', d_fr: 'Jusqu’à 5 pages ou écrans', d_en: 'Up to 5 pages or screens', k: 1 },
		{ id: 'm', fr: 'Moyen', en: 'Medium', d_fr: '6 à 15 pages ou écrans', d_en: '6 to 15 pages or screens', k: 1.4 },
		{ id: 'l', fr: 'Grand', en: 'Large', d_fr: 'Plus de 15 pages ou écrans', d_en: 'More than 15 pages or screens', k: 2 }
	];
	const options = [
		{ id: 'pay', fr: 'Paiement en ligne (carte, mobile money)', en: 'Online payment (card, mobile money)', lo: 500, hi: 1000 },
		{ id: 'lang', fr: 'Plusieurs langues', en: 'Several languages', lo: 400, hi: 800 },
		{ id: 'booking', fr: 'Réservation ou prise de rendez-vous', en: 'Booking or appointments', lo: 500, hi: 1200 },
		{ id: 'account', fr: 'Espace client avec connexion', en: 'Customer area with login', lo: 800, hi: 2000 },
		{ id: 'wa', fr: 'Chatbot WhatsApp', en: 'WhatsApp chatbot', lo: 800, hi: 2000 },
		{ id: 'content', fr: 'Rédaction des textes', en: 'Copywriting', lo: 300, hi: 800 }
	];
	const delays = [
		{ id: 'free', fr: 'Pas pressé', en: 'No rush', k: 1 },
		{ id: 'normal', fr: 'Dans 1 à 2 mois', en: 'Within 1–2 months', k: 1 },
		{ id: 'urgent', fr: 'Urgent (moins d’un mois)', en: 'Urgent (under a month)', k: 1.15 }
	];

	let step = $state(0);
	let type = $state<string | null>(null);
	let size = $state<string | null>(null);
	let opts = $state<string[]>([]);
	let delay = $state<string | null>(null);

	let email = $state('');
	let nom = $state('');
	let tel = $state('');
	let sending = $state(false);
	let sent = $state(false);
	let err = $state(false);

	const round = (n: number) => Math.round(n / 100) * 100;
	const est = $derived.by(() => {
		const ty = types.find((x) => x.id === type);
		const sz = sizes.find((x) => x.id === size);
		const dl = delays.find((x) => x.id === delay);
		if (!ty || !sz) return null;
		let lo = ty.lo * sz.k;
		let hi = ty.hi * sz.k;
		for (const o of options.filter((o) => opts.includes(o.id))) {
			lo += o.lo;
			hi += o.hi;
		}
		const k = dl?.k ?? 1;
		return { lo: Math.max(1500, round(lo * k)), hi: round(hi * k) };
	});
	const fmt = (n: number) => n.toLocaleString(en ? 'en-GB' : 'fr-FR') + ' €';

	function pick(fn: () => void) {
		fn();
		if (step === 0) track('estimator_start');
		setTimeout(() => (step += 1), 180);
	}
	function toggleOpt(id: string) {
		opts = opts.includes(id) ? opts.filter((x) => x !== id) : [...opts, id];
	}

	const summary = $derived(
		[
			`${t('Projet', 'Project')} : ${types.find((x) => x.id === type)?.[lang] ?? ''}`,
			`${t('Taille', 'Size')} : ${sizes.find((x) => x.id === size)?.[lang] ?? ''}`,
			`${t('Options', 'Options')} : ${options.filter((o) => opts.includes(o.id)).map((o) => o[lang]).join(', ') || t('aucune', 'none')}`,
			`${t('Délai', 'Timing')} : ${delays.find((x) => x.id === delay)?.[lang] ?? ''}`,
			est ? `${t('Estimation', 'Estimate')} : ${fmt(est.lo)} – ${fmt(est.hi)}` : ''
		].join('\n')
	);

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		if (!est) return;
		sending = true;
		err = false;
		const params = new URLSearchParams({
			'form-name': 'contact',
			'bot-field': '',
			entreprise: nom,
			email,
			telephone: tel,
			service: types.find((x) => x.id === type)?.svc ?? '',
			budget: `${fmt(est.lo)} – ${fmt(est.hi)} (${t('simulateur', 'estimator')})`,
			besoin: `[${t('Simulateur de prix', 'Price estimator')}]\n${summary}`
		});
		try {
			const res = await fetch('/__forms.html', {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: params.toString()
			});
			if (!res.ok) throw new Error();
			sent = true;
			track('generate_lead', { lead_source: 'simulateur_prix', service: type ?? undefined });
		} catch {
			err = true;
		} finally {
			sending = false;
		}
	}

	const waHref = $derived(
		`https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(t('Bonjour Norbert, je viens de faire une estimation sur votre site :\n', 'Hello Norbert, I just used the price estimator on your website:\n') + summary)}`
	);
	const total = 4;
</script>

<div class="est">
	{#if step < total}
		<div class="bar"><span style="width:{((step + 1) / (total + 1)) * 100}%"></span></div>
		<p class="count">{t('Question', 'Question')} {step + 1} / {total}</p>
	{/if}

	{#if step === 0}
		<h2 class="q">{t('Quel est votre projet ?', 'What is your project?')}</h2>
		<div class="grid">
			{#each types as x}
				<button type="button" class="opt" class:on={type === x.id} onclick={() => pick(() => (type = x.id))}>
					<span>{x[lang]}</span>
					<small>{t('à partir de', 'from')} {fmt(x.lo)}</small>
				</button>
			{/each}
		</div>
	{:else if step === 1}
		<h2 class="q">{t('Quelle taille ?', 'How big?')}</h2>
		<div class="grid three">
			{#each sizes as x}
				<button type="button" class="opt" class:on={size === x.id} onclick={() => pick(() => (size = x.id))}>
					<span>{x[lang]}</span>
					<small>{en ? x.d_en : x.d_fr}</small>
				</button>
			{/each}
		</div>
	{:else if step === 2}
		<h2 class="q">{t('Des fonctionnalités en plus ?', 'Any extra features?')}</h2>
		<p class="hint">{t('Plusieurs choix possibles, ou aucun.', 'Pick as many as you need, or none.')}</p>
		<div class="grid">
			{#each options as x}
				<button type="button" class="opt check" class:on={opts.includes(x.id)} onclick={() => toggleOpt(x.id)} aria-pressed={opts.includes(x.id)}>
					<span class="box">{#if opts.includes(x.id)}<Check size={14} />{/if}</span>
					<span>{x[lang]}</span>
				</button>
			{/each}
		</div>
		<button type="button" class="next" onclick={() => (step = 3)}>{t('Continuer', 'Continue')} <ArrowRight size={18} /></button>
	{:else if step === 3}
		<h2 class="q">{t('Pour quand ?', 'When do you need it?')}</h2>
		<div class="grid three">
			{#each delays as x}
				<button type="button" class="opt" class:on={delay === x.id} onclick={() => pick(() => (delay = x.id))}>
					<span>{x[lang]}</span>
				</button>
			{/each}
		</div>
	{:else if est}
		<div class="result">
			<p class="kick">{t('Votre estimation', 'Your estimate')}</p>
			<p class="range">{fmt(est.lo)} <span>–</span> {fmt(est.hi)}</p>
			<p class="note">{t('Estimation indicative hors taxes. Le devis final dépend de votre projet : il est gratuit et détaillé ligne par ligne.', 'Indicative estimate, excluding tax. Your final quote depends on your project: it is free and itemised line by line.')}</p>

			{#if sent}
				<div class="ok">
					<CircleCheck size={22} />
					<div>
						<strong>{t('C’est envoyé !', 'Sent!')}</strong>
						<p>{t('Norbert vous répond sous 24 h avec un devis précis. Pour aller plus vite, écrivez-lui sur WhatsApp.', 'Norbert will reply within 24 hours with a precise quote. For a faster answer, message him on WhatsApp.')}</p>
						<a class="wa" href={waHref} target="_blank" rel="noopener"><MessageCircle size={18} /> WhatsApp</a>
					</div>
				</div>
			{:else}
				<form class="lead" onsubmit={submit}>
					<p class="lead-t">{t('Recevez le détail de cette estimation et un devis précis, gratuitement :', 'Get the full breakdown and a precise quote, for free:')}</p>
					<input type="email" required placeholder={t('Votre e-mail *', 'Your email *')} bind:value={email} aria-label={t('Votre e-mail', 'Your email')} />
					<div class="two">
						<input type="text" placeholder={t('Nom ou entreprise', 'Name or company')} bind:value={nom} aria-label={t('Nom ou entreprise', 'Name or company')} />
						<input type="tel" placeholder={t('WhatsApp ou téléphone', 'WhatsApp or phone')} bind:value={tel} aria-label={t('Téléphone', 'Phone')} />
					</div>
					<button class="send" disabled={sending}>{sending ? t('Envoi…', 'Sending…') : t('Recevoir mon devis gratuit', 'Get my free quote')} <ArrowRight size={18} /></button>
					{#if err}<p class="err">{t('L’envoi a échoué. Réessayez ou écrivez-nous sur WhatsApp.', 'Sending failed. Try again or message us on WhatsApp.')}</p>{/if}
					<p class="small">{t('Pas de spam. Une seule réponse, de Norbert directement.', 'No spam. One reply, from Norbert himself.')}</p>
				</form>
			{/if}
		</div>
	{/if}

	{#if step > 0 && !sent}
		<button type="button" class="back" onclick={() => (step -= 1)}><ArrowLeft size={16} /> {t('Retour', 'Back')}</button>
	{/if}
</div>

<style>
	.est { max-width: 760px; margin: 0 auto; background: var(--color-surface, #fff); color: inherit; border: 1px solid rgba(0,0,0,.08); border-radius: var(--r); padding: clamp(1.25rem, 4vw, 2.5rem); box-shadow: 0 20px 60px -30px rgba(0,0,0,.25); }
	.bar { height: 6px; border-radius: var(--r); background: rgba(0,0,0,.06); overflow: hidden; }
	.bar span { display: block; height: 100%; background: #84cc16; transition: width .3s; }
	.count { font-size: .8rem; color: #6b7280; margin: .6rem 0 0; }
	.q { font-size: clamp(1.35rem, 3vw, 1.8rem); font-weight: 700; margin: .5rem 0 1.25rem; letter-spacing: -.01em; }
	.hint { margin: -.75rem 0 1rem; color: #6b7280; font-size: .9rem; }
	.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: .75rem; }
	.grid.three { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
	.opt { text-align: left; display: flex; flex-direction: column; gap: .25rem; padding: 1rem 1.1rem; border-radius: var(--r); border: 1.5px solid rgba(0,0,0,.1); background: transparent; cursor: pointer; font-weight: 600; transition: border-color .15s, background .15s, transform .15s; color: inherit; }
	.opt:hover { border-color: #84cc16; transform: translateY(-1px); }
	.opt.on { border-color: rgb(var(--accent-2)); background: rgba(132,204,22,.12); }
	.opt small { font-weight: 500; color: #6b7280; font-size: .82rem; }
	.opt.check { flex-direction: row; align-items: center; gap: .7rem; }
	.box { width: 22px; height: 22px; flex: none; border-radius: var(--r-s); border: 1.5px solid rgba(0,0,0,.25); display: grid; place-items: center; color: #fff; }
	.opt.check.on .box { background: rgb(var(--accent-2)); border-color: rgb(var(--accent-2)); }
	.next, .send { margin-top: 1.25rem; display: inline-flex; align-items: center; gap: .5rem; background: #111814; color: #d9f99d; border: 0; border-radius: var(--r); padding: .85rem 1.5rem; font-weight: 700; cursor: pointer; }
	.send { width: 100%; justify-content: center; background: #84cc16; color: #111814; }
	.send:disabled { opacity: .6; }
	.back { margin-top: 1.25rem; display: inline-flex; align-items: center; gap: .35rem; background: none; border: 0; color: #6b7280; cursor: pointer; font-size: .9rem; }
	.result { text-align: center; }
	.kick { text-transform: uppercase; letter-spacing: .12em; font-size: .75rem; font-weight: 700; color: rgb(var(--accent-2)); margin: 0; }
	.range { font-size: clamp(1.6rem, 3vw, 2.2rem); font-weight: 800; margin: .3rem 0; letter-spacing: -0.01em; }
	.range span { color: #9ca3af; font-weight: 500; }
	.note { color: #6b7280; font-size: .9rem; max-width: 520px; margin: 0 auto 1.5rem; }
	.lead { text-align: left; display: grid; gap: .65rem; background: rgba(132,204,22,.07); border-radius: var(--r); padding: 1.25rem; }
	.lead-t { margin: 0 0 .25rem; font-weight: 600; }
	.lead input { width: 100%; padding: .8rem 1rem; border-radius: var(--r-s); border: 1px solid rgba(0,0,0,.12); background: #fff; font: inherit; color: #111; }
	.two { display: grid; grid-template-columns: 1fr 1fr; gap: .65rem; }
	@media (max-width: 560px) { .two { grid-template-columns: 1fr; } }
	.small { font-size: .78rem; color: #6b7280; margin: 0; text-align: center; }
	.err { color: #dc2626; font-size: .85rem; margin: 0; }
	.ok { display: flex; gap: .8rem; text-align: left; background: rgba(132,204,22,.12); border-radius: var(--r); padding: 1.25rem; color: #3f6212; }
	.ok p { margin: .25rem 0 .75rem; color: inherit; }
	.wa { display: inline-flex; align-items: center; gap: .4rem; background: #25d366; color: #fff; padding: .6rem 1.1rem; border-radius: var(--r); font-weight: 700; text-decoration: none; }
	:global([data-theme='dark']) .est { background: rgb(var(--surface)); border-color: rgba(255,255,255,.1); }
	:global([data-theme='dark']) .opt { border-color: rgba(255,255,255,.15); }
	:global([data-theme='dark']) .lead input { background: #0b0f0c; color: #eee; border-color: rgba(255,255,255,.15); }
</style>
