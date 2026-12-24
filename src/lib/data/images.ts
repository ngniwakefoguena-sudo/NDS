/** Images du site (static/images/nds), chacune en plusieurs largeurs. */
export interface Visual { w: number; h: number; sizes: number[] }
const big = (): Visual => ({ w: 1400, h: 1120, sizes: [480, 900, 1400] });
const photo = (): Visual => ({ w: 1200, h: 960, sizes: [480, 900, 1200] });
export const visuals = {
	accueil: photo(), equipe: photo(), application: photo(), ia: photo(), automatisation: photo(), seo: photo(), leads: photo(),
	// Rendus 3D, un par page : ne jamais réutiliser la même image sur deux pages
	'3d-services': photo(), '3d-agence': photo(), '3d-monde': photo(), '3d-afrique': photo(), '3d-cm': photo(), '3d-ci': photo(), '3d-sn': photo(), '3d-ga': photo(), '3d-projets': photo(), '3d-blog': photo(), '3d-contact': photo(), '3d-devis': photo(), '3d-securite': photo(), '3d-boutique': photo(), '3d-design': photo(), '3d-backend': photo(), '3d-data': photo(), '3d-formation': photo(), '3d-code': photo(), '3d-etapes': photo(),
	// Accueil : les quatre moments de la même scène
	'3d-parcours-1': photo(), '3d-parcours-2': photo(), '3d-parcours-3': photo(), '3d-parcours-4': photo(), '3d-parcours-en-1': photo(), '3d-parcours-en-2': photo(), '3d-parcours-en-3': photo(), '3d-parcours-en-4': photo(),
	vendia: { w: 900, h: 720, sizes: [480, 900] }, velume: { w: 900, h: 720, sizes: [480, 900] }, studconnect: { w: 900, h: 720, sizes: [480, 900] }
} satisfies Record<string, Visual>;
export type VisualName = keyof typeof visuals;

/** Image de chaque service (clé : adresse française). */
export const serviceVisual: Record<string, VisualName> = {
	'creation-site-web': '3d-boutique', 'application-mobile': 'application', 'intelligence-artificielle': 'ia', 'automatisation-n8n': 'automatisation',
	'marketing-digital-seo': 'seo', 'generation-de-leads': 'leads', 'data-engineering': '3d-data', formation: '3d-formation', 'design-ui-ux': '3d-design', 'backend-api': '3d-backend'
};

/** Image des pages pays (clé : pays). */
export const paysVisual: Record<string, VisualName> = { cameroun: '3d-cm', 'cote-d-ivoire': '3d-ci', senegal: '3d-sn', gabon: '3d-ga' };
