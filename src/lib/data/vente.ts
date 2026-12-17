/** Textes commerciaux de l'accueil : audit gratuit, offres de départ, déroulé et questions fréquentes. */
const fr = {
	audit: {
		title: 'Votre site vous fait-il perdre des clients ?',
		text: 'Donnez-nous son adresse. Vous recevez en 48 h un audit gratuit : vitesse, visibilité sur Google et ce qui empêche vos visiteurs de vous contacter.',
		label: 'Adresse de votre site', placeholder: 'votresite.fr', button: 'Recevoir mon audit gratuit', note: 'Gratuit et sans engagement.',
		none: { text: 'Pas encore de site ?', label: 'Estimez votre budget en 1 minute', href: '/estimation' }, to: '/contact', prefix: 'Site à auditer : '
	},
	offers: {
		title: 'Des prix clairs dès le départ', text: 'Trois façons de commencer. Vous recevez un devis détaillé, ligne par ligne, sous 24 h.',
		more: 'Voir l’offre', quote: 'Demander mon devis',
		items: [
			{ name: 'Site internet', price: '1 500 €', for: 'Pour être trouvé sur Google et recevoir des demandes.', list: ['Maquettes validées avec vous', 'Adapté au téléphone', 'Bases du référencement Google incluses', 'Formulaire de contact', 'Vous modifiez vos textes vous-même'], href: '/services/creation-site-web', quote: '/contact?service=D%C3%A9veloppement%20Web#formulaire' },
			{ name: 'Application mobile', price: '3 000 €', for: 'Pour tester votre idée auprès de vrais utilisateurs.', list: ['Première version avec les écrans essentiels', 'iPhone et Android en un seul projet', 'Publication App Store et Google Play', 'Planning fixé étape par étape'], href: '/services/application-mobile', quote: '/contact?service=Application%20Mobile#formulaire' },
			{ name: 'Agent IA ou automatisation', price: '5 000 €', for: 'Pour répondre à vos clients et gagner du temps, jour et nuit.', list: ['Analyse de vos besoins', 'Assistant sur votre site ou WhatsApp', 'Connecté à vos outils', 'Testé avec vos vraies questions clients'], href: '/services/intelligence-artificielle', quote: '/contact?service=Intelligence%20Artificielle#formulaire' }
		]
	},
	from: 'à partir de',
	steps: {
		title: 'De votre idée à vos premiers clients',
		items: [
			['Vous nous parlez de votre projet', 'Un premier échange gratuit, sur WhatsApp ou en visio. Devis détaillé sous 24 h.'],
			['Vous validez les maquettes', 'Vous voyez à quoi ressemblera votre projet avant qu’on écrive la première ligne de code.'],
			['Vous testez au fur et à mesure', 'Nous avançons par étapes, avec une version en ligne que vous pouvez essayer.'],
			['Nous mettons en ligne, et nous restons', 'Formation à la prise en main, corrections et améliorations après le lancement.']
		]
	},
	faq: {
		title: 'Les questions qu’on nous pose avant de commencer', ask: 'Poser ma question à Chaya',
		items: [
			{ q: 'Combien coûte un site internet professionnel ?', a: 'Un site vitrine démarre à 1 500 €. Le prix augmente avec le nombre de pages et les fonctionnalités : réservation, paiement en ligne, boutique. Le devis est gratuit et détaillé.' },
			{ q: 'En combien de temps mon site est-il en ligne ?', a: 'Comptez en général 2 à 4 semaines pour un site vitrine. Une boutique en ligne ou une application demande plus de temps. Le planning est fixé avec vous dès le départ.' },
			{ q: 'Je ne suis pas en France, pouvons-nous travailler ensemble ?', a: 'Oui. Nous travaillons à distance avec des entreprises en Afrique, en Europe et en Amérique du Nord, par WhatsApp, visio et e-mail. Le devis peut être en euros, en dollars ou en francs CFA.' },
			{ q: 'Est-ce que mes clients me trouveront sur Google ?', a: 'Les bases du référencement sont incluses dans chaque site : vitesse, balises, plan du site et inscription à la Search Console. Un accompagnement SEO peut ensuite vous faire gagner des positions.' },
			{ q: 'Mes clients pourront-ils payer par Mobile Money ?', a: 'Oui. Nous intégrons Orange Money, MTN Mobile Money et Wave en plus de la carte bancaire, sur votre site ou sur WhatsApp.' },
			{ q: 'Que se passe-t-il après la mise en ligne ?', a: 'Nous vous formons à la prise en main, puis nous restons disponibles pour corriger, améliorer et faire évoluer votre projet.' }
		]
	}
};
const en: typeof fr = {
	audit: {
		title: 'Is your website losing you customers?',
		text: 'Give us its address. Within 48 hours you get a free audit: speed, Google visibility and what stops visitors from contacting you.',
		label: 'Your website address', placeholder: 'yourwebsite.com', button: 'Get my free audit', note: 'Free, with no commitment.',
		none: { text: 'No website yet?', label: 'Estimate your budget in 1 minute', href: '/en/estimate' }, to: '/en/contact', prefix: 'Website to audit: '
	},
	offers: {
		title: 'Clear prices from the start', text: 'Three ways to begin. You receive a detailed, line-by-line quote within 24 hours.',
		more: 'See the offer', quote: 'Get my quote',
		items: [
			{ name: 'Website', price: '€1,500', for: 'To be found on Google and receive enquiries.', list: ['Mock-ups approved with you', 'Mobile-friendly', 'Google SEO foundations included', 'Contact form', 'Edit your texts yourself'], href: '/en/services/website-development', quote: '/en/contact#formulaire' },
			{ name: 'Mobile app', price: '€3,000', for: 'To test your idea with real users.', list: ['First version with the essential screens', 'iPhone and Android in one project', 'App Store and Google Play release', 'Step-by-step schedule'], href: '/en/services/mobile-app-development', quote: '/en/contact#formulaire' },
			{ name: 'AI agent or automation', price: '€5,000', for: 'To answer your clients and save time, day and night.', list: ['Analysis of your needs', 'Assistant on your site or WhatsApp', 'Connected to your tools', 'Tested with real customer questions'], href: '/en/services/artificial-intelligence', quote: '/en/contact#formulaire' }
		]
	},
	from: 'from',
	steps: {
		title: 'From your idea to your first customers',
		items: [
			['You tell us about your project', 'A free first call, on WhatsApp or by video. Detailed quote within 24 hours.'],
			['You approve the mock-ups', 'You see what your project will look like before we write any code.'],
			['You test as we go', 'We move in stages, with an online version you can try.'],
			['We launch, and we stay', 'Training, fixes and improvements after launch.']
		]
	},
	faq: {
		title: 'Questions people ask before starting', ask: 'Ask Chaya my question',
		items: [
			{ q: 'How much does a professional website cost?', a: 'A business website starts at €1,500. The price grows with the number of pages and features such as booking, online payment or a store. The quote is free and detailed.' },
			{ q: 'How long before my website is online?', a: 'Usually 2 to 4 weeks for a business website. An online store or an app takes longer. We agree on the schedule from the start.' },
			{ q: 'I am not in France, can we work together?', a: 'Yes. We work remotely with businesses in Africa, Europe and North America, by WhatsApp, video call and e-mail. Quotes can be in euros, US dollars or CFA francs.' },
			{ q: 'Will my customers find me on Google?', a: 'SEO foundations are included in every website: speed, tags, sitemap and Search Console registration. Ongoing SEO can then improve your rankings.' },
			{ q: 'Can my customers pay online?', a: 'Yes. We integrate card payments and mobile money such as Orange Money, MTN Mobile Money and Wave, on your website or on WhatsApp.' },
			{ q: 'What happens after launch?', a: 'We train you to use your site, then stay available to fix, improve and extend it.' }
		]
	}
};
export const vente = { fr, en };
