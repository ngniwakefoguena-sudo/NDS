/** Images du site (static/images/v), chacune en plusieurs largeurs. */
export interface Visual { w: number; h: number; sizes: number[] }
const big = (): Visual => ({ w: 1400, h: 1120, sizes: [480, 900, 1400] });
const photo = (): Visual => ({ w: 1200, h: 960, sizes: [480, 900, 1200] });
export const visuals = {
	site: big(), application: big(), ia: big(), automatisation: big(), seo: big(), leads: big(),
	equipe: photo(), contact: photo(), blog: photo(), data: photo(), formation: photo(), design: photo(), backend: photo(), devis: photo(),
	vendia: { w: 900, h: 720, sizes: [480, 900] }, velume: { w: 900, h: 720, sizes: [480, 900] }
} satisfies Record<string, Visual>;
export type VisualName = keyof typeof visuals;

/** Image de chaque service (clé : adresse française). */
export const serviceVisual: Record<string, VisualName> = {
	'creation-site-web': 'site', 'application-mobile': 'application', 'intelligence-artificielle': 'ia', 'automatisation-n8n': 'automatisation',
	'marketing-digital-seo': 'seo', 'generation-de-leads': 'leads', 'data-engineering': 'data', formation: 'formation', 'design-ui-ux': 'design', 'backend-api': 'backend'
};
