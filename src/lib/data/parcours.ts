/** Accueil : la soirée d'un client, en quatre moments (exemple). Chaque moment correspond à un état de la scène 3D « 3d-parcours ». */
export const parcours = {
	fr: {
		title: 'Ce soir, un client cherche ce que vous vendez',
		text: 'Voici ce qui se passe quand tout est bien en place. Un exemple en quatre moments, du premier clic au paiement.',
		pick: 'Choisir un moment',
		items: [
			{ time: '20 h 14', title: 'Il vous cherche sur Google', text: 'Votre entreprise s’affiche avec vos avis, vos horaires et un bouton pour vous appeler. Nous travaillons votre fiche Google et votre référencement pour que ce soit vous qu’il voie.', href: '/services/marketing-digital-seo', cta: 'Être trouvé sur Google' },
			{ time: '20 h 15', title: 'Il ouvre votre site sur son téléphone', text: 'La page s’affiche vite. Il comprend ce que vous faites, voit vos prix et trouve le bouton pour réserver. Il n’a aucune raison d’aller voir ailleurs.', href: '/services/creation-site-web', cta: 'Avoir un site comme ça' },
			{ time: '20 h 16', title: 'Il pose une question, vous êtes à table', text: 'Votre assistant lui répond tout de suite, sur votre site ou sur WhatsApp. Il donne vos horaires, propose un rendez-vous et garde son numéro pour vous.', href: '/services/intelligence-artificielle', cta: 'Répondre jour et nuit' },
			{ time: '20 h 20', title: 'Il réserve et il paie', text: 'Par carte, Orange Money, MTN ou Wave. La facture part toute seule et le rendez-vous s’ajoute à votre agenda. Vous le découvrez demain matin.', href: '/services/automatisation-n8n', cta: 'Automatiser mes ventes' }
		]
	},
	en: {
		title: 'Tonight, a customer is looking for what you sell',
		text: 'Here is what happens when everything is in place. One example in four moments, from the first click to the payment.',
		pick: 'Choose a moment',
		items: [
			{ time: '8:14 pm', title: 'They search for you on Google', text: 'Your business shows up with your reviews, your opening hours and a button to call you. We work on your Google profile and your SEO so that you are the one they see.', href: '/en/services/digital-marketing-seo', cta: 'Get found on Google' },
			{ time: '8:15 pm', title: 'They open your website on their phone', text: 'The page loads fast. They understand what you do, see your prices and find the button to book. They have no reason to look elsewhere.', href: '/en/services/website-development', cta: 'Get a website like this' },
			{ time: '8:16 pm', title: 'They ask a question while you are at dinner', text: 'Your assistant replies right away, on your website or on WhatsApp. It gives your hours, offers an appointment and keeps their number for you.', href: '/en/services/artificial-intelligence', cta: 'Reply day and night' },
			{ time: '8:20 pm', title: 'They book and they pay', text: 'By card or mobile money. The invoice goes out by itself and the appointment lands in your calendar. You find out tomorrow morning.', href: '/en/services/business-automation', cta: 'Automate my sales' }
		]
	}
};
