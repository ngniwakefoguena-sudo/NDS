/** Textes de la page d'accueil, en français et en anglais. */
export const home = {
	fr: {
		hero: {
			key: 'Agence web et IA, partout dans le monde',
			a: 'Nous créons votre',
			words: ['site web', 'application mobile', 'automatisation', 'agent IA', 'référencement Google'],
			sr: 'site web, application mobile, automatisation ou agent IA',
			b: 'qui vous ramène des clients.',
			text: 'Norbert Digital Service est une agence web, mobile et IA qui travaille partout dans le monde. Un seul interlocuteur, une réponse sous 24h.',
			primary: { href: '/contact', label: 'Démarrer un projet' },
			secondary: { href: '/services', label: 'Voir nos services' },
			trust: 'Noté 5,0 sur Google (4 avis), plus de 30 clients accompagnés'
		},
		seeService: 'Voir ce service',
		navLabel: 'Aller à un service',
		partners: { title: 'Ils nous font confiance', text: 'Faites tourner les logos pour découvrir les entreprises qui travaillent avec nous.' },
		demo: 'Demander une démo',
		products: [
			{
				name: 'vendia', href: '/vendia', cta: 'Découvrir Vendia',
				title: 'Vendia, l’agent commercial intelligent sur WhatsApp',
				text: 'Il accueille vos clients, calcule un devis exact, encaisse par Mobile Money ou carte et envoie le contrat en PDF. Automatiquement, 24h/24, pour tous les secteurs : assurance, microfinance, santé, écoles et commerce.',
				points: ['Réponse immédiate, jour et nuit', 'Prix issus de vos barèmes officiels', 'Tableau de bord en temps réel'],
				video: '/videos/nds/vendia-presentation-voix.mp4', poster: '/images/nds/vendia-video.webp', videoLabel: 'Présentation vidéo de Vendia'
			},
			{
				name: 'velume', href: '/velume', cta: 'Découvrir Vélume',
				title: 'Vélume, le logiciel de gestion tout-en-un',
				text: 'Caisse et paiements, factures, stock, réservations, planning, CRM et WhatsApp dans une seule application. Pour les cafés, restaurants, studios et commerces du monde entier.',
				points: ['Plus de 30 applications intégrées', 'Tous moyens de paiement, multi-devises', 'Assistant IA, en français et en anglais'],
				video: '/videos/nds/velume-presentation-voix.mp4', poster: '/images/nds/velume-video.webp', videoLabel: 'Présentation vidéo de Vélume'
			},
			{
				name: 'studconnect', href: '/studconnect', cta: 'Découvrir StudConnect',
				title: 'StudConnect, la plateforme de gestion scolaire',
				text: 'Emplois du temps, présences, notes, bulletins PDF, scolarités et espace parents, plus un générateur IA qui prépare devoirs, examens et corrigés. Pensé pour les écoles, collèges, lycées et centres de formation en Afrique.',
				points: ['Bulletins PDF en un clic', 'Parents prévenus des absences', 'Générateur IA d’épreuves'],
				video: '/videos/nds/studconnect-presentation-voix.mp4', poster: '/images/nds/studconnect-video.webp', videoLabel: 'Présentation vidéo de StudConnect'
			}
		],
		videos: {
			title: 'Nos services en moins d’une minute',
			text: 'Touchez une vidéo pour la lancer avec le son.',
			items: [
				{ slug: 'site', label: 'Site internet', title: 'Un site pro qui vous apporte des clients', href: '/services/creation-site-web', cta: 'Voir l’offre' },
				{ slug: 'google', label: 'Fiche Google', title: 'Être trouvé sur Google et Google Maps', href: '/services/marketing-digital-seo', cta: 'Voir l’offre' },
				{ slug: 'auto', label: 'Automatisation', title: 'Gagnez des heures chaque semaine', href: '/services/automatisation-n8n', cta: 'Voir l’offre' },
				{ slug: 'vendia', label: 'Vendia', title: 'Vos ventes sur WhatsApp, 24 h/24', href: '/vendia', cta: 'Découvrir Vendia' },
				{ slug: 'velume', label: 'Vélume', title: 'Caisse, stock, réservations : une seule app', href: '/velume', cta: 'Découvrir Vélume' },
				{ slug: 'studconnect', label: 'StudConnect', title: 'Toute votre école dans une plateforme', href: '/studconnect', cta: 'Découvrir StudConnect' }
			]
		},
		work: { title: 'Quelques réalisations', all: 'Toutes les réalisations' },
		guides: { title: 'Nos guides pour réussir en ligne', all: 'Tous les articles' },
		cta: {
			title: 'Un projet en tête ? Parlons-en.',
			text: 'Projets à partir de 1 500 €. Estimez votre budget en 1 minute, ou décrivez votre besoin : réponse sous 24h avec une première proposition.',
			offerLabel: 'Offert :', offer: 'l’audit de votre site actuel en 48 h (vitesse, Google, conversion).',
			estimate: { href: '/estimation', label: 'Estimer mon projet en 1 minute' },
			audit: { href: '/contact?service=Audit%20gratuit#formulaire', label: 'Demander mon audit gratuit' },
			wa: 'Écrire sur WhatsApp'
		}
	},
	en: {
		hero: {
			key: 'Web development company and AI agency, worldwide',
			a: 'We build the',
			words: ['website', 'mobile app', 'automation', 'AI assistant', 'SEO strategy'],
			sr: 'websites, apps and AI tools',
			b: 'that brings you clients.',
			text: 'Norbert Digital Service is a web, mobile and AI agency working with businesses all over the world. One point of contact, 100% remote, a reply within 24 hours.',
			primary: { href: '/en/contact', label: 'Start a project' },
			secondary: { href: '/en/services', label: 'See our services' },
			trust: 'Rated 5.0 on Google (4 reviews), 30+ clients served'
		},
		seeService: 'See this service',
		navLabel: 'Jump to a service',
		partners: { title: 'They trust us', text: 'Spin the logos to meet the companies that work with us.' },
		demo: 'Book a demo',
		products: [
			{
				name: 'vendia', href: '/en/vendia', cta: 'Discover Vendia',
				title: 'Vendia, the AI sales agent on WhatsApp',
				text: 'It welcomes your clients, calculates an exact quote, collects payment by card or mobile money and sends the contract as a PDF. Automatically, 24/7, for every industry: insurance, finance, healthcare, education and retail.',
				points: ['Instant replies, day and night', 'Prices taken from your own rate cards', 'Real-time dashboard'],
				video: '/videos/nds/vendia-presentation-voix.mp4', poster: '/images/nds/vendia-video.webp', videoLabel: 'Vendia video presentation'
			},
			{
				name: 'velume', href: '/en/velume', cta: 'Discover Vélume',
				title: 'Vélume, the all-in-one business management software',
				text: 'Point of sale and payments, invoices, stock, bookings, staff scheduling, CRM and WhatsApp in a single app. For cafés, restaurants, studios and shops worldwide.',
				points: ['30+ built-in apps', 'All payment methods, multi-currency', 'AI assistant, in English and French'],
				video: '/videos/nds/velume-presentation-voix.mp4', poster: '/images/nds/velume-video.webp', videoLabel: 'Vélume video presentation'
			},
			{
				name: 'studconnect', href: '/en/studconnect', cta: 'Discover StudConnect',
				title: 'StudConnect, the school management platform',
				text: 'Timetables, attendance, grades, PDF report cards, school fees and a parent portal, plus an AI generator that prepares homework, exams and answer keys. Built for schools and training centres in Africa.',
				points: ['PDF report cards in one click', 'Parents alerted of absences', 'AI exam generator'],
				video: '/videos/nds/studconnect-presentation-voix.mp4', poster: '/images/nds/studconnect-video.webp', videoLabel: 'StudConnect video presentation'
			}
		],
		videos: {
			title: 'Our services in under a minute',
			text: 'Tap a video to play it with sound. (Videos in French.)',
			items: [
				{ slug: 'site', label: 'Website', title: 'A professional website that brings you customers', href: '/en/services/website-development', cta: 'See the offer' },
				{ slug: 'google', label: 'Google profile', title: 'Get found on Google and Google Maps', href: '/en/services/digital-marketing-seo', cta: 'See the offer' },
				{ slug: 'auto', label: 'Automation', title: 'Save hours every week', href: '/en/services/business-automation', cta: 'See the offer' },
				{ slug: 'vendia', label: 'Vendia', title: 'Your sales on WhatsApp, 24/7', href: '/en/vendia', cta: 'Discover Vendia' },
				{ slug: 'velume', label: 'Vélume', title: 'Checkout, stock, bookings: one app', href: '/en/velume', cta: 'Discover Vélume' },
				{ slug: 'studconnect', label: 'StudConnect', title: 'Your whole school on one platform', href: '/en/studconnect', cta: 'Discover StudConnect' }
			]
		},
		work: { title: 'Our work', all: 'All projects' },
		guides: { title: 'Our guides', all: 'All articles' },
		cta: {
			title: 'Got a project in mind? Let’s talk.',
			text: 'Projects from €1,500. Estimate your budget in 1 minute, or describe your needs: reply within 24 hours with a first proposal.',
			offerLabel: 'Free:', offer: 'a 48-hour audit of your current website (speed, Google, conversion).',
			estimate: { href: '/en/estimate', label: 'Estimate my project in 1 minute' },
			audit: { href: '/en/contact#formulaire', label: 'Get my free audit' },
			wa: 'Message us on WhatsApp'
		}
	}
};
