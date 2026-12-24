<script lang="ts">
	import { page } from '$app/state';
	import { isEn } from '$lib/i18n';
	import { site } from '$lib/data/site';
	const currentYear = new Date().getFullYear();
	const en = $derived(isEn(page.url.pathname));
	const servicesFr = [
		['/services/creation-site-web', 'Création de site internet'],
		['/services/application-mobile', 'Création d’application mobile'],
		['/services/intelligence-artificielle', 'Intelligence Artificielle'],
		['/services/automatisation-n8n', 'Automatisation'],
		['/services/marketing-digital-seo', 'SEO et marketing digital'],
		['/services/generation-de-leads', 'Génération de Leads'],
		['/services/data-engineering', 'Data Engineering'],
		['/services/formation', 'Formation'],
		['/services/design-ui-ux', 'Design UI/UX'],
		['/services/backend-api', 'Backend & API'],
		['/vendia', 'Vendia · Agent WhatsApp'],
		['/velume', 'Vélume · Logiciel de gestion'],
		['/studconnect', 'StudConnect · Gestion scolaire']
	];
	const servicesEn = [
		['/en/services/website-development', 'Website development'],
		['/en/services/mobile-app-development', 'Mobile app development'],
		['/en/services/artificial-intelligence', 'Artificial intelligence'],
		['/en/services/business-automation', 'Business automation'],
		['/en/services/digital-marketing-seo', 'SEO & digital marketing'],
		['/en/services/lead-generation', 'Lead generation'],
		['/en/services/data-engineering', 'Data engineering'],
		['/en/services/ai-training', 'AI training'],
		['/en/services/ui-ux-design', 'UI/UX design'],
		['/en/services/backend-api-development', 'Backend & API'],
		['/en/vendia', 'Vendia · WhatsApp sales agent'],
		['/en/velume', 'Vélume · Business management software'],
		['/en/studconnect', 'StudConnect · School management']
	];
	const moreFr = [
		['/agence-web', 'Agence web'],
		['/agence-web-afrique', 'Agence web en Afrique'],
		['/agence-web-cameroun', 'Agence web Cameroun'],
		['/agence-web-cote-d-ivoire', 'Agence web Côte d’Ivoire'],
		['/agence-web-international', 'Agence web internationale'],
		['/about', 'À Propos'],
		['/projects', 'Réalisations'],
		['/blog', 'Blog'],
		['/contact', 'Contact'],
		['/en', 'English version']
	];
	const moreEn = [
		['/en/about', 'About us'],
		['/en/services', 'All services'],
		['/en/projects', 'Our work'],
		['/en/blog', 'Blog'],
		['/en/contact', 'Contact'],
		['/', 'Version française']
	];
	const svc = $derived(en ? servicesEn : servicesFr);
	const more = $derived(en ? moreEn : moreFr);
</script>

<footer class="footer-main">
	<!-- Barre d'actions : posée dans le pied de page, elle ne suit pas l'écran -->
	<div class="act">
		<a class="b" href={en ? '/en/contact#formulaire' : '/contact#formulaire'}>{en ? 'Free quote' : 'Devis gratuit'}</a>
		<a class="b wa" href="https://wa.me/33659173774?text={encodeURIComponent(en ? 'Hello Norbert, I would like a quote for my project.' : 'Bonjour Norbert, je souhaite un devis pour mon projet.')}" target="_blank" rel="noopener">WhatsApp</a>
		<button class="b line" type="button" onclick={() => window.dispatchEvent(new Event('chaya:ouvrir'))}>{en ? 'Ask Chaya' : 'Discuter avec Chaya'}</button>
	</div>
	<div class="footer-content">
		<!-- Three-column grid -->
		<div class="footer-grid">

			<!-- LEFT COLUMN: Nos services -->
			<div class="footer-col col-services">
				<h2 class="col-heading">{en ? 'Our services' : 'Nos services'}</h2>
				<ul class="link-list">
					{#each svc as [href, label]}<li><a {href} class="footer-link">{label}</a></li>{/each}
				</ul>
			</div>

			<!-- CENTER COLUMN: Logo + Name + Socials -->
			<div class="footer-col col-brand">
				<a href={en ? '/en' : '/'} class="brand-block">
					<div class="logo-wrapper">
						<img
							src="/images/logo-mark.webp"
							alt="Norbert Digital Service"
							width="80"
							height="80"
							class="logo-img"
						/>
					</div>
					<div class="brand-text">
						<span class="brand-name">Norbert</span>
						<span class="brand-sub">Digital Service</span>
					</div>
				</a>

				<p class="brand-tagline">
					{en ? 'Custom digital solutions to turn your vision into reality.' : 'Solutions digitales sur mesure pour transformer votre vision en réalité.'}
				</p>

				<!-- Social icons row -->
				<div class="social-row">
					<!-- LinkedIn -->
					<a
						href="https://www.linkedin.com/company/norbert-digital-service/"
						target="_blank"
						rel="noopener"
						aria-label="LinkedIn"
						class="social-circle social-linkedin"
					>
						<svg class="social-svg" fill="currentColor" viewBox="0 0 24 24">
							<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
						</svg>
					</a>

					<!-- Facebook -->
					<a
						href={site.socials.facebook}
						target="_blank"
						rel="noopener"
						aria-label="Facebook"
						class="social-circle social-facebook"
					>
						<svg class="social-svg" fill="currentColor" viewBox="0 0 24 24">
							<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
						</svg>
					</a>

					<!-- Instagram -->
					<a
						href={site.socials.instagram}
						target="_blank"
						rel="noopener"
						aria-label="Instagram"
						class="social-circle social-instagram"
					>
						<svg class="social-svg" fill="currentColor" viewBox="0 0 24 24">
							<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
						</svg>
					</a>

					<!-- TikTok -->
					<a
						href={site.socials.tiktok}
						target="_blank"
						rel="noopener"
						aria-label="TikTok"
						class="social-circle social-tiktok"
					>
						<svg class="social-svg" fill="currentColor" viewBox="0 0 24 24">
							<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.66a8.16 8.16 0 0 0 4.77 1.52V6.73a4.85 4.85 0 0 1-1.84-.04z"/>
						</svg>
					</a>

					<!-- WhatsApp -->
					<a
						href="https://wa.me/33659173774?text=Salut%20%2C%20Je%20souhaite%20en%20savoir%20plus%20sur%20vos%20services%20digitaux"
						target="_blank"
						rel="noopener"
						aria-label="WhatsApp"
						class="social-circle social-whatsapp"
					>
						<svg class="social-svg" viewBox="0 0 24 24" fill="currentColor">
							<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
						</svg>
					</a>
				</div>

				<!-- Email -->
				<a href="mailto:norbertdigitalservices@gmail.com" class="email-link">
					<svg class="email-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
					</svg>
					norbertdigitalservices@gmail.com
				</a>
			</div>

			<!-- RIGHT COLUMN: En savoir plus -->
			<div class="footer-col col-about">
				<h2 class="col-heading">{en ? 'Learn more' : 'En savoir plus'}</h2>
				<ul class="link-list">
					{#each more as [href, label]}<li><a {href} class="footer-link">{label}</a></li>{/each}
				</ul>
			</div>
		</div>
	</div>

	<!-- Copyright bar -->
	<div class="copyright-bar">
		<div class="copyright-inner">
			<p>© {currentYear} Norbert Digital Service. {en ? 'All rights reserved.' : 'Tous droits réservés.'}</p>
			<p>{en ? 'Designed & built by' : 'Conçu & développé par'} <strong>Norbert Digital Service</strong></p>
		</div>
	</div>
</footer>

<style>
	.act { max-width: 84rem; margin: 0 auto; padding: 2.5rem 1.5rem 0; display: flex; flex-wrap: wrap; gap: 0.7rem; color: #fff; }
	.act .wa { background: #25d366; color: #06210f; }
	@media (max-width: 480px) { .act .b { flex: 1 1 40%; white-space: nowrap; padding-inline: 1rem; } .act button { flex-basis: 100% !important; } }
	/* ─── Footer Main ─── */
	.footer-main {
		background: rgb(var(--night));
		position: relative;
		z-index: 0;
	}

	.footer-content {
		max-width: 84rem;
		margin: 0 auto;
		padding: 3.5rem 1.5rem 2.5rem;
	}

	/* ─── Grid ─── */
	.col-brand { order: -1; }
	.footer-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 3rem;
	}

	@media (min-width: 768px) {
		.footer-grid {
			grid-template-columns: 1.5fr 1fr 1fr;
			gap: 2rem;
		}
	}

	/* ─── Column Base ─── */
	.footer-col {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		text-align: left;
	}

	@media (min-width: 768px) {
		.col-services {
			align-items: flex-start;
			text-align: left;
		}
		.col-brand { padding-right: 2rem; }
	}

	/* ─── Column Headings ─── */
	.col-heading {
		font-family: 'Sora', system-ui, sans-serif;
		font-size: 1rem;
		font-weight: 650;
		color: rgb(var(--lime));
		margin-bottom: 1rem;
	}
	/* ─── Links ─── */
	.link-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}
	.footer-link {
		color: rgba(255, 255, 255, 0.78);
		text-decoration: none;
		font-size: 0.97rem;
		transition: color 0.25s ease, padding-left 0.25s ease;
		line-height: 1.6;
	}
	.footer-link:hover {
		color: #ffffff;
		padding-left: 4px;
	}

	/* ─── Brand Center ─── */
	.brand-block {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		margin-bottom: 1rem;
	}
	.logo-wrapper {
		width: 72px;
		height: 72px;
		border-radius: var(--r);
		overflow: hidden;
		
		flex-shrink: 0;
		transition: box-shadow 0.3s ease, transform 0.3s ease;
	}
	.brand-block:hover .logo-wrapper {
		
		transform: scale(1.05);
	}
	.logo-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1;
	}
	.brand-name {
		font-family: 'Sora', system-ui, sans-serif;
		font-size: 1.35rem;
		font-weight: 700;
		color: #ffffff;
		letter-spacing: -0.01em;
	}
	.brand-sub {
		font-family: 'Sora', system-ui, sans-serif;
		font-size: 1rem;
		font-weight: 600;
		color: rgb(var(--lime));
		
		margin-top: 0.25rem;
	}
	.brand-tagline {
		color: rgba(255, 255, 255, 0.72);
		font-size: 0.95rem;
		line-height: 1.6;
		max-width: 280px;
		margin-bottom: 1.5rem;
	}

	/* ─── Social Icons ─── */
	.social-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1.25rem;
	}
	.social-circle {
		width: 42px;
		height: 42px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #fff;
		transition: transform 0.25s ease, box-shadow 0.25s ease;
	}
	.social-circle:hover {
		transform: translateY(-3px) scale(1.1);
	}
	.social-svg {
		width: 18px;
		height: 18px;
	}

	/* Brand colors */
	.social-linkedin {
		background: #0077b5;
	}
	.social-linkedin:hover {
	}

	.social-facebook {
		background: #1877f2;
	}
	.social-facebook:hover {
	}

	.social-instagram {
		background: linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
	}
	.social-instagram:hover {
	}

	.social-tiktok {
		background: #2c3226;
	}
	.social-tiktok:hover {
	}

	.social-whatsapp {
		background: #25d366;
	}
	.social-whatsapp:hover {
	}

	/* ─── Email ─── */
	.email-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: rgba(255, 255, 255, 0.72);
		font-size: 0.95rem;
		text-decoration: none;
		transition: color 0.25s ease;
	}
	.email-link:hover {
		color: rgb(var(--lime));
	}
	.email-icon {
		width: 16px;
		height: 16px;
		flex-shrink: 0;
	}

	/* ─── Copyright Bar ─── */
	.copyright-bar {
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		background: rgba(0, 0, 0, 0.15);
	}
	.copyright-inner {
		max-width: 84rem;
		margin: 0 auto;
		padding: 1.25rem 1.5rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
		text-align: center;
	}
	.copyright-inner p {
		color: rgba(255, 255, 255, 0.66);
		font-size: 0.88rem;
		margin: 0;
	}
	.copyright-inner strong {
		color: #fff;
		font-weight: 600;
	}

	@media (min-width: 768px) {
		.copyright-inner {
			flex-direction: row;
			justify-content: space-between;
		}
	}
</style>
