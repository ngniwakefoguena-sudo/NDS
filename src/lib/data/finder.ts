/**
 * Répertoire des services, rangé par objectif du client (accueil, page Services, menu).
 * Textes courts, sans jargon : ce que la personne obtient, et le prix de départ.
 */
import type { VisualName } from './images';

export interface FinderItem { href: string; image: VisualName; name: string; text: string; price: string }
export interface FinderGroup { id: string; goal: string; text: string; items: FinderItem[] }

const fr: FinderGroup[] = [
	{
		id: 'creer', goal: 'Créer mon site ou mon application', text: 'Vous partez de zéro, ou votre site actuel ne vous convient plus.',
		items: [
			{ href: '/services/creation-site-web', image: '3d-boutique', name: 'Site internet', text: 'Un site vitrine ou une boutique en ligne qui vous apporte des clients.', price: 'Dès 1 500 €' },
			{ href: '/services/application-mobile', image: 'application', name: 'Application mobile', text: 'Votre application sur iPhone et Android, publiée sur les stores.', price: 'Dès 3 000 €' },
			{ href: '/services/design-ui-ux', image: '3d-design', name: 'Design et maquettes', text: 'L’apparence et le parcours de votre site, validés avant de développer.', price: 'Sur devis' },
			{ href: '/services/backend-api', image: '3d-backend', name: 'Backend et API', text: 'La partie technique qui relie vos outils, vos données et vos paiements.', price: 'Sur devis' }
		]
	},
	{
		id: 'clients', goal: 'Trouver plus de clients', text: 'Votre activité tourne, mais on ne vous trouve pas assez sur Google.',
		items: [
			{ href: '/services/marketing-digital-seo', image: 'seo', name: 'Référencement Google et publicité', text: 'Apparaître sur Google et dans ChatGPT quand on cherche votre métier.', price: 'Dès 5 000 €' },
			{ href: '/services/generation-de-leads', image: 'leads', name: 'Génération de leads', text: 'Des demandes de prospects qualifiés, suivies automatiquement.', price: 'Sur devis' }
		]
	},
	{
		id: 'temps', goal: 'Gagner du temps avec l’IA', text: 'Vos équipes répètent les mêmes tâches ou répondent aux mêmes questions.',
		items: [
			{ href: '/services/intelligence-artificielle', image: 'ia', name: 'Agent IA et chatbot', text: 'Un assistant qui répond à vos clients sur votre site ou WhatsApp.', price: 'Dès 5 000 €' },
			{ href: '/services/automatisation-n8n', image: 'automatisation', name: 'Automatisation', text: 'Relances, factures et rapports qui se font tout seuls.', price: 'Dès 5 000 €' },
			{ href: '/services/data-engineering', image: '3d-data', name: 'Tableaux de bord', text: 'Tous vos chiffres au même endroit, toujours à jour.', price: 'Sur devis' },
			{ href: '/services/formation', image: '3d-formation', name: 'Formation IA', text: 'Vos équipes apprennent à utiliser l’IA sur leurs vrais dossiers.', price: 'Sur devis' }
		]
	},
	{
		id: 'logiciels', goal: 'Utiliser un logiciel prêt à l’emploi', text: 'Nos produits, à découvrir en démo gratuite.',
		items: [
			{ href: '/vendia', image: 'vendia', name: 'Vendia', text: 'L’agent commercial qui vend pour vous sur WhatsApp, jour et nuit.', price: 'Démo gratuite' },
			{ href: '/velume', image: 'velume', name: 'Vélume', text: 'Caisse, stock, factures et réservations dans une seule application.', price: 'Démo gratuite' },
			{ href: '/studconnect', image: 'studconnect', name: 'StudConnect', text: 'Emplois du temps, présences, bulletins et scolarités : toute l’école dans une plateforme.', price: 'Démo gratuite' }
		]
	}
];

const en: FinderGroup[] = [
	{
		id: 'build', goal: 'Build my website or app', text: 'You are starting from scratch, or your current site no longer works for you.',
		items: [
			{ href: '/en/services/website-development', image: '3d-boutique', name: 'Website', text: 'A business website or online store that brings you clients.', price: 'From €1,500' },
			{ href: '/en/services/mobile-app-development', image: 'application', name: 'Mobile app', text: 'Your app on iPhone and Android, published on both stores.', price: 'From €3,000' },
			{ href: '/en/services/ui-ux-design', image: '3d-design', name: 'Design and mock-ups', text: 'The look and journey of your product, approved before development.', price: 'On quote' },
			{ href: '/en/services/backend-api-development', image: '3d-backend', name: 'Backend and API', text: 'The technical layer connecting your tools, data and payments.', price: 'On quote' }
		]
	},
	{
		id: 'clients', goal: 'Get more clients', text: 'Business is running, but people do not find you on Google.',
		items: [
			{ href: '/en/services/digital-marketing-seo', image: 'seo', name: 'SEO and advertising', text: 'Show up on Google and in ChatGPT when people look for what you do.', price: 'From €5,000' },
			{ href: '/en/services/lead-generation', image: 'leads', name: 'Lead generation', text: 'Qualified enquiries, followed up automatically.', price: 'On quote' }
		]
	},
	{
		id: 'time', goal: 'Save time with AI', text: 'Your team repeats the same tasks or answers the same questions.',
		items: [
			{ href: '/en/services/artificial-intelligence', image: 'ia', name: 'AI agent and chatbot', text: 'An assistant that answers your clients on your site or WhatsApp.', price: 'From €5,000' },
			{ href: '/en/services/business-automation', image: 'automatisation', name: 'Automation', text: 'Follow-ups, invoices and reports that run on their own.', price: 'From €5,000' },
			{ href: '/en/services/data-engineering', image: '3d-data', name: 'Dashboards', text: 'All your numbers in one place, always up to date.', price: 'On quote' },
			{ href: '/en/services/ai-training', image: '3d-formation', name: 'AI training', text: 'Your team learns to use AI on its own real work.', price: 'On quote' }
		]
	},
	{
		id: 'software', goal: 'Use ready-made software', text: 'Our products, available as a free demo.',
		items: [
			{ href: '/en/vendia', image: 'vendia', name: 'Vendia', text: 'The sales agent that sells for you on WhatsApp, day and night.', price: 'Free demo' },
			{ href: '/en/velume', image: 'velume', name: 'Vélume', text: 'Point of sale, stock, invoices and bookings in a single app.', price: 'Free demo' },
			{ href: '/en/studconnect', image: 'studconnect', name: 'StudConnect', text: 'Timetables, attendance, report cards and fees: the whole school on one platform.', price: 'Free demo' }
		]
	}
];

export const finder = { fr, en };
export const finderText = {
	fr: { title: 'Quel est votre objectif ?', text: 'Choisissez ce que vous voulez obtenir : nous vous montrons le bon service et son prix de départ.', see: 'Voir', unsure: 'Vous hésitez ?', help: 'Estimer mon projet en 1 minute', helpHref: '/estimation', call: 'Demander conseil', callHref: '/contact' },
	en: { title: 'What is your goal?', text: 'Pick what you want to achieve: we show you the right service and its starting price.', see: 'See', unsure: 'Not sure?', help: 'Estimate my project in 1 minute', helpHref: '/en/estimate', call: 'Ask for advice', callHref: '/en/contact' }
};
