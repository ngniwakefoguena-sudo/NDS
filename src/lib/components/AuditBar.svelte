<script lang="ts">
	import { goto } from '$app/navigation';
	import { track } from '$utils/track';
	import { vente } from '$lib/data/vente';
	let { lang }: { lang: 'fr' | 'en' } = $props();
	const t = $derived(vente[lang].audit);
	let site = $state('');
	function go(e: SubmitEvent) {
		e.preventDefault();
		track('audit_request_start', {});
		goto(`${t.to}?service=${encodeURIComponent('Audit gratuit')}&site=${encodeURIComponent(site.trim())}#formulaire`);
	}
</script>

<section class="au" aria-labelledby="audit-title">
	<div class="in">
		<div>
			<h2 id="audit-title">{t.title}</h2>
			<p>{t.text}</p>
		</div>
		<form onsubmit={go}>
			<label for="audit-site">{t.label}</label>
			<div class="row">
				<input id="audit-site" name="site" type="text" inputmode="url" autocapitalize="none" autocomplete="url" spellcheck="false" required placeholder={t.placeholder} bind:value={site} />
				<button class="b dark" type="submit">{t.button}</button>
			</div>
			<small>{t.note} {t.none.text} <a href={t.none.href}>{t.none.label}</a></small>
		</form>
	</div>
</section>

<style>
	.au { background: rgb(var(--lime)); color: rgb(var(--night)); }
	.in { max-width: 84rem; margin: 0 auto; padding: 2.6rem 1.25rem; display: grid; gap: 1.6rem; align-items: center; }
	h2 { font-size: clamp(1.6rem, 2.8vw, 2.4rem); font-weight: 650; line-height: 1.12; letter-spacing: -0.03em; margin: 0; }
	p { margin: 0.8rem 0 0; font-size: 1.05rem; line-height: 1.55; max-width: 36rem; }
	label { display: block; font-weight: 650; margin-bottom: 0.5rem; }
	.row { display: grid; gap: 0.7rem; }
	input { min-width: 0; font: inherit; font-size: 1.05rem; padding: 0.95rem 1.3rem; border-radius: 999px; border: 2px solid rgb(var(--night)); background: #fff; color: #0e0f0e; }
	input:focus-visible { outline: 3px solid rgb(var(--night)); outline-offset: 2px; }
	.b.dark { background: rgb(var(--night)) !important; color: #fff !important; }
	small { display: block; margin-top: 0.9rem; font-size: 0.95rem; line-height: 1.5; }
	a { font-weight: 650; text-decoration: underline; text-underline-offset: 3px; }
	@media (min-width: 640px) { .row { grid-template-columns: 1fr auto; } }
	@media (min-width: 1000px) { .in { grid-template-columns: 1fr 1.15fr; gap: 4rem; padding: 3.2rem 2rem; } }
</style>
