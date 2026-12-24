/**
 * Moteur de réponse de Chaya, sans service extérieur : il comprend la question (service, prix, délai,
 * contact…), retrouve la bonne réponse dans le contenu du site et propose la suite.
 * Il prend le relais dès que l'IA n'est pas disponible, pour que Chaya réponde 24h/24.
 */
export interface Svc { id: string; name: string; url: string; price: string; text: string; intro: string; includes: string[]; pricing?: string[] }
export interface Knowledge { services: Svc[]; qa: { q: string; a: string; s?: string }[]; articles: { t: string; u: string }[]; steps: string[] }
export interface Base { fr: Knowledge; en: Knowledge }
export interface Answer { text: string; chips: string[]; service?: string; lead?: { email: string; telephone: string } }
type Lang = 'fr' | 'en';

const SITE = 'https://norbertdigitalservice.fr';
const WA = 'https://wa.me/33659173774';

export const norm = (s: string) =>
	s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, ' ').replace(/[^a-z0-9+@.€$ ]/g, ' ').replace(/\.(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();

const STOP = new Set(('le la les l un une des de du d et ou a au aux en dans sur pour par avec sans ce cet cette ces c est sont suis es etre etes ai as avez avoir ont je j tu il elle on nous vous ils me m te se s mon ma mes ton ta tes son sa ses notre nos votre vos qui que qu quoi dont y ne n pas plus si mais donc car comme tout tous toute toutes faire fait faites faut peut peux pouvez pouvoir puis puisse veux voudrais souhaite aimerais besoin svp merci bonjour bonsoir aussi tres bien ' +
	'the an of to in on for with without is are am be been i you we they he she it my your our their me us this that these those do does did can could would should will want need have has please and or not so as at by from what which how any some hello hi').split(' '));

const STEM = (w: string) => (w.length > 4 ? w.replace(/(ements?|ations?|ment|euses?|eurs?|eux|ees?|ers?|ez|ies|es|s|x|e)$/, '') || w : w);

/* Mots différents, même idée */
const SYN: Record<string, string> = {};
const syn = (to: string, words: string) => words.split(' ').forEach((w) => (SYN[STEM(w)] = to));
syn('prix', 'prix tarif tarifs cout coute couter coutent budget combien cher chers payer price prices pricing cost costs much fee fees rate');
syn('delai', 'delai delais duree temps longtemps semaines jours livraison rapidement quand long weeks days deadline delivery fast');
syn('site', 'site sites siteweb website websites internet vitrine web');
syn('app', 'application applications appli app apps mobile ios android');
syn('google', 'google referencement seo positionnement visibilite visible ranking rank');
syn('ia', 'ia ai intelligence artificielle artificial chatgpt');
syn('chatbot', 'chatbot chatbots bot assistant robot');
syn('boutique', 'boutique ecommerce commerce shopify woocommerce store shop vendre');
syn('paiement', 'paiement paiements payment payments momo mtn orange wave money carte stripe');
syn('appareil', 'appareil appareils tablette ordinateur telephone device devices tablet phone computer');
syn('reseaux', 'reseaux sociaux facebook instagram tiktok linkedin social');

const PLACES = /\b(france|paris|lyon|marseille|cameroun|cameroon|douala|yaounde|cote d ivoire|ivory coast|abidjan|senegal|dakar|gabon|libreville|congo|kinshasa|benin|cotonou|togo|lome|mali|bamako|maroc|morocco|casablanca|tunisie|algerie|belgique|belgium|suisse|switzerland|canada|montreal|usa|etats unis|united states|london|uk|afrique|africa|etranger|abroad|diaspora|mon pays|my country|worldwide|a distance|remotely)\b/;

const tokens = (s: string) => norm(s).split(/[ .]+/).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => SYN[STEM(w)] ?? STEM(w));

/** Vrai si les deux mots ne diffèrent que d'une lettre (fautes de frappe). */
function near(a: string, b: string) {
	if (a === b) return true;
	if (Math.min(a.length, b.length) < 5 || Math.abs(a.length - b.length) > 1) return false;
	let i = 0;
	while (i < a.length && i < b.length && a[i] === b[i]) i++;
	const [x, y] = [a.slice(i), b.slice(i)];
	return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

/* Comment reconnaître chaque service */
const SERVICE: [string, RegExp][] = [
	['vendia', /\bvendia\b/],
	['studconnect', /\bstud ?connect\b|gestion scolaire|etablissements? scolaires?|logiciel (d.)?ecole|bulletins?|\bschool\b|report cards?/],
	['velume', /\bvelume\b|\bcaisse\b|point de vente|logiciel de gestion|(gestion|gerer) (\w+ )?(stock|restaurant|cafe|salon|boutique)|\berp\b|point of sale|\bpos\b/],
	['formation', /\bform(ation|er|ations|ez)\b|\bapprendre\b|\btraining\b|\blearn\b|\bcours\b/],
	['auto', /automat|\bn8n\b|\bzapier\b|\bmake\b|\brelances?\b|taches repetitives|workflow|repetitive/],
	['leads', /\bleads?\b|prospect|landing|trouver (des|de nouveaux|plus de) clients|plus de clients|more (clients|customers)|avoir des clients/],
	['ia', /\bia\b|\bai\b|chat ?bot|intelligence art|chatgpt|\brag\b|assistant (virtuel|ia)|\bagents?\b|whatsapp (bot|business)/],
	['seo', /\bseo\b|\bgeo\b|referenc|google|publicite|\bpub\b|\bads\b|reseaux sociaux|community|marketing|instagram|facebook|tiktok|social media|advertis/],
	['data', /tableaux? de bord|dashboard|\bdata\b|donnees|scraping|statistiques|reporting|power bi/],
	['design', /design|maquette|\blogo|\bui\b|\bux\b|charte|identite visuelle|figma|graphi|mock ?up|branding/],
	['api', /\bapi\b|backend|back end|logiciel|outil metier|serveur|base de donnees|django|fastapi|software|mobile money|orange money|\bmomo\b|\bwave\b/],
	['app', /\bappli|\bapps?\b|android|\bios\b|iphone|flutter|react native|play store|app store/],
	['site', /\bsites?\b|site ?web|internet|boutique|e ?commerce|vitrine|shopify|wordpress|\bwix\b|website|online store|refonte|page web|nom de domaine|hebergement|web ?shop/]
];

export function detectService(text: string, lang: Lang = 'fr'): string | undefined {
	let t = norm(text);
	// « j'ai », « n'ai » ne parlent pas d'intelligence artificielle
	if (lang === 'fr') t = t.replace(/\bai\b/g, '');
	if (/refonte|refaire (mon|notre|un|le) site|moderniser (mon|notre) site/.test(t)) return 'site';
	// « Un site avec paiement Mobile Money » : le projet, c'est le site
	if (/\bsites?\b|boutique|website|online store/.test(t)) t = t.replace(/mobile money|orange money|\bmomo\b|\bwave\b|paiement (en ligne|mobile)/g, '');
	return SERVICE.find(([, re]) => re.test(t))?.[0];
}

const CHIPS = {
	fr: { start: ['Je veux créer un site web', 'Quels sont vos services ?', 'Combien coûte un projet ?', 'Parler à Norbert'], price: 'Quel est le prix ?', time: 'Quel délai ?', quote: 'Je veux un devis', human: 'Parler à Norbert', services: 'Voir tous les services', how: 'Comment ça se passe ?', inc: 'Que comprend le service ?' },
	en: { start: ['I want a website', 'What services do you offer?', 'How much does a project cost?', 'Talk to Norbert'], price: 'What is the price?', time: 'How long does it take?', quote: 'I want a quote', human: 'Talk to Norbert', services: 'See all services', how: 'How does it work?', inc: 'What is included?' }
};

export function answer(message: string, base: Base, lang: Lang, last?: string): Answer {
	const k = base[lang];
	const c = CHIPS[lang];
	const fr = lang === 'fr';
	const t = norm(message);
	const words = t.split(' ');
	let svcId = detectService(message, lang);
	// « Ça marche avec Orange Money ? » après une question sur Vendia : on reste sur Vendia
	if (svcId === 'api' && (last === 'vendia' || last === 'velume') && /money|momo|wave/.test(norm(message))) svcId = undefined;
	const id = svcId ?? last;
	const svc = k.services.find((s) => s.id === id);
	const link = (u: string) => (u.startsWith('/') ? SITE + u : u);
	const contact = link(fr ? '/contact' : '/en/contact');
	const estimate = link(fr ? '/estimation' : '/en/estimate');
	const has = (re: RegExp) => re.test(t);
	const isWord = (...list: string[]) => words.some((w) => list.some((l) => near(w, l)));
	const chips = (...x: (string | false | undefined)[]) => x.filter((v): v is string => !!v).slice(0, 4);
	const say = (text: string, ch: string[], service = svcId ?? last): Answer => ({ text, chips: ch, service });

	/* 1. Le visiteur laisse ses coordonnées */
	const email = message.match(/[\w.+-]+@[\w-]+\.[\w.-]*\w/)?.[0] ?? '';
	const phone = (message.match(/(?:\+|00)?\d[\d\s().-]{7,}\d/)?.[0] ?? '').trim();
	if (email || (phone.replace(/\D/g, '').length >= 8 && !has(/\d (euros?|€|fcfa|cfa|dollars?)/))) {
		const where = email || phone;
		return {
			text: fr
				? `Merci, c’est noté : **${where}**. Je transmets votre demande à Norbert, qui vous répond **sous 24 h ouvrées**. Pour gagner du temps, vous pouvez déjà me décrire votre projet ou nous écrire sur WhatsApp : ${WA}`
				: `Thank you, noted: **${where}**. I am passing your request to Norbert, who replies **within 24 working hours**. You can also message us on WhatsApp: ${WA}`,
			chips: chips(c.services, c.price, c.how), service: id, lead: { email, telephone: phone }
		};
	}

	const wantsPrice = has(/\b(prix|tarifs?|couts?|coute\w*|combien|budget|cher|price|prices|pricing|costs?|how much|rates?)\b/) && !has(/combien de (temps|jours|semaines)/);
	const wantsTime = has(/\b(delais?|combien de (temps|jours|semaines)|duree|livraison|how long|deadline|timeline)\b|quand (sera|serait)|en combien/);
	const short = words.length <= 5;

	/* 2. Politesse */
	if (short && !svcId && !wantsPrice && (isWord('bonjour', 'bonsoir', 'salut', 'hello', 'coucou') || has(/^(hi|hey|slt|bjr|cc|yo)\b/)))
		return say(fr ? 'Bonjour ! Je suis **Chaya**. Dites-moi ce que vous cherchez : un site, une application, plus de clients, un chatbot, des tâches à automatiser… Je vous donne le prix de départ, le délai et la bonne page.' : 'Hello! I am **Chaya**. Tell me what you are looking for: a website, an app, more clients, a chatbot, automation… I will give you the starting price and the right page.', c.start, last);
	if (short && (isWord('merci', 'thanks', 'thank', 'parfait') || has(/^(ok|super|d accord|great)\b/)) && !wantsPrice && !svcId)
		return say(fr ? 'Avec plaisir ! Voulez-vous que Norbert vous recontacte gratuitement ? Laissez-moi simplement votre **numéro** ou votre **e-mail**.' : 'My pleasure! Would you like Norbert to contact you, free of charge? Just leave me your **phone number** or **e-mail**.', chips(c.quote, c.human, c.services));
	if (has(/\b(aide|aider|help|conseil|conseils)\b/) && words.length <= 7 && !svcId)
		return say(fr ? 'Bien sûr, je vous guide. **Quel est votre objectif ?** Choisissez ci-dessous, ou décrivez votre activité en une phrase.' : 'Of course. **What is your goal?** Pick one below, or describe your business in one sentence.', fr ? ['Créer un site internet', 'Je veux plus de clients', 'Gagner du temps avec l’IA', c.human] : ['Build a website', 'Get more clients', 'Save time with AI', c.human], last);
	if (short && (isWord('revoir', 'bientot') || has(/\b(bye|goodbye|bonne (journee|soiree))\b/)))
		return say(fr ? `À bientôt ! Je reste disponible ici 24h/24, et Norbert sur WhatsApp : ${WA}` : `See you soon! I am here 24/7, and Norbert is on WhatsApp: ${WA}`, chips(c.services, c.quote));
	if (has(/qui (es tu|etes vous)|tu es qui|t es qui|un robot|une ia\b|(are you|who are you)/) && short)
		return say(fr ? 'Je suis **Chaya**, l’assistante automatique de Norbert Digital Service. Je réponds 24h/24 sur nos services, nos prix et nos délais, et je transmets vos demandes à Norbert.' : 'I am **Chaya**, the automated assistant of Norbert Digital Service. I answer 24/7 about our services, prices and lead times, and pass your requests to Norbert.', c.start);

	/* 2 bis. Objections et questions pratiques */
	if (has(/pas (beaucoup |trop |assez )?d argent|petits? budgets?|peu de moyens|trop cher|moins cher|pas cher|cheap|low budget|too expensive|reduction|remise|discount/))
		return say(fr
			? `C’est une vraie question, et on peut commencer petit :\n- Un **site vitrine** démarre à 1 500 €\n- Une application peut commencer par une **première version simple** dès 3 000 €\n- Une automatisation peut porter sur **une seule tâche**, la plus coûteuse en temps, puis s’élargir\nDonnez votre budget à Norbert : il vous dit franchement ce qui est possible. Estimation immédiate : ${estimate}`
			: `You can start small:\n- A **business website** starts at €1,500\n- An app can begin with a **simple first version** from €3,000\nTell Norbert your budget and he will tell you honestly what is possible. Instant estimate: ${estimate}`, chips(c.quote, c.human, c.services));
	if (has(/\b(fcfa|cfa|xaf|xof|dollars?|devises?|euros?|currency|usd)\b|(payer|regler|paiement) (en|par) (plusieurs|virement|tranche)|virement|acompte|mensualite|instal+ments?/))
		return say(fr ? 'Le devis peut être établi en **euros, en dollars ou en francs CFA**, avec un paiement par virement ou par carte selon votre pays. L’échéancier se discute avec Norbert et figure dans le devis.' : 'Quotes can be in **euros, US dollars or CFA francs**, with payment by bank transfer or card depending on your country. The payment schedule is agreed with Norbert and written in the quote.', chips(c.quote, c.human, c.price));
	if (has(/hebergement|heberger|nom de domaine|hosting|domain name/))
		return say(fr ? 'Nous vous conseillons sur l’**hébergement** et le **nom de domaine** (.fr, .com, .cm, .ci…) selon votre activité et votre pays. Le choix se fait ensemble au cadrage, et les éventuels frais sont indiqués ligne par ligne dans le devis.' : 'We advise you on **hosting** and your **domain name** based on your business and country. We choose together at the start, and any fees are listed line by line in the quote.', chips(c.quote, c.price, c.human));
	const faqIn = (sid: string, re: RegExp) => k.qa.find((f) => f.s === sid && re.test(norm(f.q)));
	const moyens = (id === 'vendia' || id === 'velume') && has(/\b(mtn|orange|wave|momo|mobile money|visa|mastercard|paiements?|payments?|carte|especes|cash)\b/) ? faqIn(id, /paiement|payment/) : undefined;
	if (moyens) return say(moyens.a, chips(c.time, c.quote, c.human));
	const social = has(/facebook|instagram|tiktok|linkedin|reseaux sociaux|social media|community/) ? faqIn('seo', /reseaux sociaux|social/) : undefined;
	if (social && !wantsPrice) return say(social.a + `\n${fr ? 'En savoir plus' : 'Learn more'} : ${link(k.services.find((x) => x.id === 'seo')!.url)}`, chips(c.price, c.quote, c.human), 'seo');
	if (has(/refonte|refaire (mon|notre|un|le) site|redesign/) && !wantsPrice && !wantsTime)
		return say(fr ? `Oui, nous **refaisons votre site sans perdre votre référencement** : plan de redirections, migration maîtrisée et design moderne. Pour commencer, l’**audit gratuit** de votre site actuel vous est envoyé en 48 h : ${SITE}/contact?service=Audit%20gratuit` : `Yes, we **redesign your site without losing your Google rankings**, with a careful migration and redirect plan. Start with a **free audit** of your current site: ${contact}`, chips(c.price, c.time, c.quote, c.human), 'site');
	if (has(PLACES) && !has(/temps fait|meteo|weather/) && !wantsPrice && !wantsTime)
		return say(fr ? `Oui ! Nous travaillons **à distance partout dans le monde**, notamment en France, au Cameroun, en Côte d’Ivoire, au Sénégal, au Gabon, en Belgique, en Suisse et au Canada. Tout se fait par WhatsApp, visio et e-mail, avec un suivi à chaque étape et un devis en euros, en dollars ou en FCFA.${svc ? '' : ' Quel est votre projet ?'}` : 'Yes! We work **100% remotely with clients all over the world**: Europe, Africa, North America and the Middle East, by video call, WhatsApp and e-mail, in English or French. What is your project?', svc ? chips(c.price, c.time, c.quote, c.human) : c.start);

	/* 3. Contact, devis, rendez-vous */
	if (has(/\b(humain|conseiller|rappel\w*|norbert|telephone|numero|appeler|joindre|parler (a|avec)|quelqu un|contacte[rz]?|contact|e ?mail|adresse|rendez vous|rdv|human|call me|phone|reach you|talk to|speak to|whatsapp)\b/) && !has(/chat ?bot|bot\b|agent|creer|vendia|automat|business|connecter|integr/))
		return say(fr
			? `Vous pouvez joindre Norbert directement :\n- **WhatsApp** (le plus rapide) : ${WA}\n- **Téléphone** : +33 6 59 17 37 74\n- **E-mail** : norbertdigitalservices@gmail.com\n- **Formulaire et rendez-vous** : ${contact}\nOu laissez-moi votre numéro ou votre e-mail ici : il vous recontacte sous 24 h ouvrées, gratuitement.`
			: `You can reach Norbert directly:\n- **WhatsApp** (fastest): ${WA}\n- **Phone**: +33 6 59 17 37 74\n- **E-mail**: norbertdigitalservices@gmail.com\n- **Form**: ${contact}\nOr leave me your phone number or e-mail here: he replies within 24 working hours, free of charge.`, chips(c.services, c.price, c.how));
	if (has(/\baudit\b/))
		return say(fr ? `Nous offrons l’**audit de votre site actuel en 48 h** : vitesse, visibilité sur Google et capacité à transformer vos visiteurs en clients. Demandez-le ici : ${SITE}/contact?service=Audit%20gratuit` : `We offer a **free audit of your current website within 48 hours**: speed, Google visibility and conversion. Ask for it here: ${contact}`, chips(c.human, c.price, c.services));
	if (has(/\b(devis|estimation|estimer|proposition|quote|estimate)\b/) && !wantsPrice)
		return say(fr
			? `Le devis est **gratuit, détaillé et envoyé sous 24 h**, sans engagement${svc ? ` pour votre projet **${svc.name}**` : ''}. Deux possibilités :\n- Laissez-moi ici votre **numéro** ou votre **e-mail**, avec une phrase sur votre projet\n- Ou remplissez le formulaire : ${contact}\nPour une première idée du budget tout de suite : ${estimate}`
			: `Quotes are **free, detailed and sent within 24 hours**, with no commitment${svc ? ` for your **${svc.name}** project` : ''}. Two options:\n- Leave me your **phone number** or **e-mail** here, with one sentence about your project\n- Or fill in the form: ${contact}\nFor an instant budget idea: ${estimate}`, chips(c.human, c.price, c.how));

	/* 4. Prix */
	const best = search(message, k, svcId ?? (last === 'vendia' || last === 'velume' ? last : undefined));
	if (wantsPrice) {
		if (svc && (svc.id === 'vendia' || svc.id === 'velume'))
			return say(fr ? `Le tarif de **${svc.name}** dépend de votre activité et des options choisies : il est précisé après une **démo gratuite**, sans engagement. Demandez la vôtre ici : ${link(svc.url)}` : `The price of **${svc.name}** depends on your business and options: it is confirmed after a **free demo**, with no commitment. Book yours here: ${link(svc.url)}`, chips(c.quote, c.time, c.human));
		if (svc)
			return say(fr
				? `**${svc.name} : ${svc.price.toLowerCase()}.**\n${svc.pricing?.[0] ?? ''}${has(/mobile money|orange money|\bmomo\b|\bwave\b|\bmtn\b|paiement/) ? '\n**Paiement en ligne et Mobile Money** (Orange Money, MTN, Wave) : possible, chiffré dans votre devis gratuit.' : ''}\nVotre fourchette en 1 minute : ${estimate}`
				: `**${svc.name}: ${svc.price.toLowerCase()}.**\nThe exact price depends on the features you need. You receive a free, detailed quote within 24 hours.\nYour price range in 1 minute: ${estimate}`, chips(c.inc, c.time, c.quote, c.human));
		const priced = k.services.filter((s) => /\d/.test(s.price));
		return say((fr ? 'Voici nos **prix de départ** :\n' : 'Here are our **starting prices**:\n') + priced.map((s) => `- **${s.name}** : ${s.price.toLowerCase()}`).join('\n') + (fr ? `\nLes autres services sont sur devis gratuit, sous 24 h. Quel projet avez-vous en tête ? Vous pouvez aussi estimer votre budget ici : ${estimate}` : `\nOther services are quoted for free within 24 hours. What is your project? You can also estimate your budget here: ${estimate}`), fr ? ['Un site internet', 'Une application mobile', 'Un chatbot IA', c.quote] : ['A website', 'A mobile app', 'An AI chatbot', c.quote]);
	}

	/* 5. Délai */
	if (wantsTime && !(best && best.score > 0.5 && /temps|delai|long/.test(norm(best.q)))) {
		const d = fr
			? id === 'vendia' ? 'Quelques jours suffisent pour personnaliser Vendia à votre marque, vos offres et vos tarifs.'
				: id === 'site' ? 'Comptez en général **2 à 4 semaines** pour un site vitrine, et plus pour une boutique en ligne ou un site sur mesure.'
				: id === 'seo' ? 'Les premiers résultats du référencement naturel sont généralement visibles **après quelques mois** de travail régulier.'
				: svc ? `Le délai de **${svc.name}** dépend de votre projet : il est fixé avec vous dès le départ, étape par étape, et indiqué dans le devis.` : 'Comptez en général **2 à 4 semaines** pour un site vitrine ; une boutique en ligne ou une application demande plus de temps.'
			: id === 'vendia' ? 'A few days are enough to tailor Vendia to your brand, offers and prices.'
				: id === 'site' || !svc ? 'A business website usually takes **a few weeks**; an online store or an app takes longer.' : `The schedule for **${svc.name}** depends on your project: we agree on it from the start and write it in the quote.`;
		return say(d + (fr ? ' Le planning exact figure dans votre devis gratuit, envoyé sous 24 h.' : ' The exact schedule is in your free quote, sent within 24 hours.'), chips(c.quote, c.price, c.human));
	}

	/* 6. Questions générales sur l'agence */
	if (!has(/comprend|inclu|contient/) && has(/\b(services?|proposez|offres?|prestations|que faites|offer|what do you do)\b/) && !svcId)
		return say((fr ? 'Voici ce que nous faisons :\n' : 'Here is what we do:\n') + k.services.map((s) => `- **${s.name}** (${s.price.toLowerCase()}) : ${s.text}`).join('\n') + (fr ? `\nQuel est votre objectif ? Tous les détails : ${SITE}/services` : `\nWhat is your goal? All details: ${SITE}/en/services`), fr ? ['Créer un site internet', 'Trouver plus de clients', 'Gagner du temps avec l’IA', c.human] : ['Build a website', 'Get more clients', 'Save time with AI', c.human], undefined);
	if (has(/\b(realisations?|references?|portfolio|exemples? de (projets?|sites?)|deja fait|clients? (avez|accompagnes)|partenaires?|avis|projects|reviews|your work)\b/))
		return say(fr ? `Plus de **30 clients accompagnés**, avec une note de **5,0 sur Google**. ICS Innovations, Afrilife Insurance, Mahkong, Puol, Capital Investment Insurance et Hair by Nelly nous font confiance. Nos réalisations : ${SITE}/projects` : `**30+ clients served**, including ICS Innovations, Afrilife Insurance, Mahkong, Puol, Capital Investment Insurance and Hair by Nelly. See our work: ${SITE}/en/projects`, chips(c.services, c.price, c.quote));
	if (has(/comment (ca|cela) (se passe|marche|fonctionne)|etapes|methode|deroul|how does it work|process|comment travaillez/) && short || has(/comment se passe/))
		return say(fr
			? 'Tout se passe en **4 étapes** :\n- **Échange gratuit** pour comprendre votre besoin, puis devis sous 24 h\n- **Conception** : vous validez les maquettes avant le développement\n- **Réalisation** par étapes, avec une version que vous pouvez tester\n- **Mise en ligne et suivi** : formation à la prise en main et accompagnement après le lancement\nVoulez-vous commencer par l’échange gratuit ?'
			: 'It takes **4 steps**:\n- **Free call** to understand your needs, then a quote within 24 hours\n- **Design**: you approve the mock-ups before development\n- **Build** in stages, with a version you can test\n- **Launch and follow-up**: training and support after launch\nShall we start with the free call?', chips(c.quote, c.price, c.human));
	if (has(/\b(maintenance|apres (la )?(livraison|lancement|mise en ligne)|support|suivi|bug|panne|after launch)\b/) && !(best && best.score > 0.6))
		return say(fr ? 'Oui, nous restons à vos côtés **après la mise en ligne** : formation à la prise en main, corrections, améliorations et évolutions. Les conditions du suivi sont précisées dans votre devis.' : 'Yes, we stay with you **after launch**: training, fixes, improvements and new features. Follow-up terms are set out in your quote.', chips(c.quote, c.price, c.human));
	if (has(/\b(ou (etes|es|se trouve)|(etes|es) (vous |tu )?ou\b|situes?|bureaux?|localis\w*|based|located|where are you)\b/) && !svcId)
		return say(fr ? 'Nous sommes basés en **Île-de-France** (Palaiseau) et nous travaillons **à distance partout dans le monde** : France, Afrique, Europe, Amérique du Nord. Les échanges se font en visio, sur WhatsApp et par e-mail.' : 'We are based near **Paris, France** and work **remotely with clients all over the world**, by video call, WhatsApp and e-mail, in English or French.', chips(c.services, c.quote, c.human));
	if (has(/\b(horaires?|ouverts?|disponibles?|24 ?h|opening hours|available)\b/) && !svcId)
		return say(fr ? `Je réponds ici **24h/24 et 7j/7**. Norbert, lui, vous répond **sous 24 h ouvrées** ; le plus rapide est WhatsApp : ${WA}` : `I answer here **24/7**. Norbert replies **within 24 working hours**; WhatsApp is the fastest: ${WA}`, chips(c.human, c.services, c.quote));

	/* 7. Le service dont parle le visiteur */
	const projet = has(/\b(creer|cree|faire|refaire|lancer|besoin|veux|voudrais|souhaite|cherche|projet|want|need|build|create|looking)\b/);
	const bare = !!svcId && tokens(message).length <= 2;
	const isQuestion = /\?/.test(message) || has(/ (ou|vs|or) /) || has(/^(est ce|comment|pourquoi|quel|quelle|quels|quelles|peut|pouvez|qu est|c est quoi|faut|do |can |what|why|which|is )/);
	if (has(/(que|quoi|qu est ce qui) (comprend|contient|inclu)|inclus|included|comprend/) && svc && svc.includes.length)
		return say((fr ? `**${svc.name}**, ce que nous pouvons inclure :\n` : `**${svc.name}**, what we can include:\n`) + svc.includes.map((i) => `- ${i}`).join('\n') + `\n${fr ? 'Tous les détails' : 'Full details'} : ${link(svc.url)}`, chips(c.price, c.time, c.quote, c.human));
	const faqAnswer = (b: NonNullable<typeof best>) => {
		const s = k.services.find((x) => x.id === (b.s ?? id));
		return say(b.a + (s ? `\n${fr ? 'En savoir plus' : 'Learn more'} : ${link(s.url)}` : ''), chips(c.price, c.time, c.quote, c.human), b.s ?? svcId ?? last);
	};
	if (isQuestion && best && best.score > 0.56) return faqAnswer(best);
	if (svcId && svc && (bare || (projet && !isQuestion)))
		return say(overview(svc), chips(c.price, c.time, svc.includes.length > 0 && c.inc, c.quote));

	/* 8. Meilleure réponse parmi les questions fréquentes du site */
	if (best && best.score >= (svcId ? 0.34 : 0.45)) return faqAnswer(best);
	if (svcId && svc) return say(overview(svc), chips(c.price, c.time, svc.includes.length > 0 && c.inc, c.quote));

	/* 9. Article du blog proche, sinon on guide */
	const art = article(message, k);
	if (art) return say(fr ? `Nous avons un guide à ce sujet : ${link(art.u)}\nSi vous préférez une réponse précise pour votre cas, laissez-moi votre numéro ou votre e-mail : Norbert vous répond sous 24 h ouvrées.` : link(art.u), chips(c.human, c.services, c.quote));
	return say(fr
		? `Je n’ai pas la réponse exacte à cette question, et je préfère ne rien inventer. Norbert peut vous répondre tout de suite sur WhatsApp : ${WA}\nOu laissez-moi votre **numéro** ou votre **e-mail**. Sinon, choisissez un sujet ci-dessous :`
		: `I do not have the exact answer to that, and I would rather not make one up. Norbert can reply on WhatsApp: ${WA}\nOr leave me your **phone number** or **e-mail**. You can also pick a topic below:`, c.start);

	function overview(s: Svc) {
		const first = s.intro;
		return fr
			? `**${s.name} (${s.price.toLowerCase()}).** ${first}\nDétails et exemples : ${link(s.url)}\nVoulez-vous un devis gratuit ? Laissez-moi votre numéro ou votre e-mail, Norbert vous recontacte sous 24 h ouvrées.`
			: `**${s.name} (${s.price.toLowerCase()}).** ${first}\nDetails: ${link(s.url)}\nWould you like a free quote? Leave me your phone number or e-mail and Norbert will get back to you within 24 working hours.`;
	}
}

/* Recherche : mots rares en commun entre la question posée et celles du site */
let idx: { k: Knowledge; items: { q: string[]; a: Set<string>; ref: Knowledge['qa'][number] }[]; idf: Map<string, number> } | null = null;
function index(k: Knowledge) {
	if (idx?.k === k) return idx;
	const items = k.qa.map((ref) => ({ q: [...new Set(tokens(ref.q))], a: new Set(tokens(ref.a)), ref }));
	const df = new Map<string, number>();
	for (const it of items) for (const w of new Set([...it.q, ...it.a])) df.set(w, (df.get(w) ?? 0) + 1);
	return (idx = { k, items, idf: new Map([...df].map(([w, n]) => [w, Math.log(1 + items.length / n)])) });
}

export function search(message: string, k: Knowledge, svc?: string) {
	const { items, idf } = index(k);
	let q = [...new Set(tokens(message))];
	// Le nom du produit ne dit pas ce que la personne demande
	const rest = q.filter((w) => !/^v(endia|elum)/.test(w));
	if (rest.length) q = rest;
	if (!q.length) return null;
	const W = (w: string) => idf.get(w) ?? 3.2;
	const total = q.reduce((n, w) => n + W(w), 0);
	let best: { q: string; a: string; s?: string; score: number } | null = null;
	for (const it of items) {
		let hit = 0;
		let back = 0;
		for (const w of q) {
			const m = it.q.find((x) => near(x, w));
			if (m) { hit += W(w); back += W(m); } else if (it.a.has(w)) hit += W(w) * 0.45;
		}
		const own = it.q.reduce((n, w) => n + W(w), 0) || 1;
		let score = (hit / total) * 0.72 + (back / own) * 0.28;
		if (svc && it.ref.s === svc) score += 0.1;
		else if (svc && it.ref.s) score -= 0.1;
		if (!best || score > best.score) best = { q: it.ref.q, a: it.ref.a, s: it.ref.s, score };
	}
	return best;
}

function article(message: string, k: Knowledge) {
	const q = [...new Set(tokens(message))].filter((w) => w.length > 2);
	let best: { u: string } | null = null;
	let top = 0;
	for (const a of k.articles) {
		const t = tokens(a.t);
		const n = q.filter((w) => t.some((x) => near(x, w))).length;
		if (n > top) { top = n; best = a; }
	}
	return top >= 2 || (top === 1 && q.length === 1) ? best : null;
}
