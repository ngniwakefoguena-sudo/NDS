/* Petites pièces réutilisées par les scènes : cartes photo, téléphones, ordinateur, globe… */
import * as THREE from 'three';
import { tex } from './engine.js';
import LAND from './land.js';
export { THREE, tex };
export const LIME = 0xb4e62e;
const std = (color, roughness, metalness, x = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...x });
export const M = {
	dark: () => std(0x1b1e1b, 0.32, 0.6), steel: () => std(0xd3d8d0, 0.24, 0.95), white: () => std(0xf4f6f1, 0.42, 0.05),
	lime: () => std(LIME, 0.35, 0.1, { emissive: LIME, emissiveIntensity: 0.28 }), glow: () => new THREE.MeshBasicMaterial({ color: 0xc8f74a, toneMapped: false }),
	glass: () => std(0xdfeee0, 0.05, 0.1, { transparent: true, opacity: 0.28 }), c: (c) => std(c, 0.45, 0.05)
};
export const mesh = (p, g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };
export const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
/** Plaque aux coins arrondis, épaisseur d, centrée */
export const slab = (p, w, h, d, r, m, x = 0, y = 0, z = 0) => { const b = Math.min(0.03, d / 3); const g = new THREE.ExtrudeGeometry(rr(w - b * 2, h - b * 2, r), { depth: d - b * 2, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, -d / 2 + b); return mesh(p, g, m, x, y, z); };
/** Image collée sur une face arrondie */
export const face = (p, w, h, r, t, z = 0, back = false) => {
	const g = new THREE.ShapeGeometry(rr(w, h, r), 10), u = g.attributes.uv, q = g.attributes.position;
	for (let i = 0; i < u.count; i++) u.setXY(i, q.getX(i) / w + 0.5, q.getY(i) / h + 0.5);
	const o = mesh(p, g, new THREE.MeshBasicMaterial({ map: typeof t === 'string' ? tex(t) : t, toneMapped: false }), 0, 0, back ? -z : z);
	if (back) o.rotation.y = Math.PI;
	return o;
};
/** Photo en relief, recto (et verso si t2) */
export const card = (p, t, w = 2.4, h = 1.6, x = 0, y = 0, z = 0, t2 = null, m = M.white()) => { const g = group(p, x, y, z); slab(g, w + 0.08, h + 0.08, 0.1, 0.14, m); g.front = face(g, w, h, 0.1, t, 0.054); face(g, w, h, 0.1, t2 || t, 0.054, true); return g; };
export const phone = (p, t, s = 1, x = 0, y = 0, z = 0) => { const g = group(p, x, y, z); g.scale.setScalar(s); slab(g, 1.42, 2.96, 0.17, 0.2, M.steel()); slab(g, 1.36, 2.9, 0.18, 0.18, M.dark()); g.front = face(g, 1.28, 2.74, 0.15, t, 0.094); slab(g, 0.34, 0.09, 0.02, 0.03, M.dark(), 0, 1.24, 0.1); const c = group(g, -0.38, 1.05, -0.11); slab(c, 0.46, 0.46, 0.06, 0.1, M.dark()); mesh(c, new THREE.SphereGeometry(0.1, 16, 12), M.steel(), -0.06, 0.06, -0.02); mesh(c, new THREE.SphereGeometry(0.07, 16, 12), M.lime(), 0.11, -0.1, -0.02); return g; };
/** Ordinateur portable ; .lid est l'axe de l'écran */
export const laptop = (p, t, s = 1, x = 0, y = 0, z = 0) => {
	const g = group(p, x, y, z); g.scale.setScalar(s);
	const b = slab(g, 4.1, 2.7, 0.14, 0.14, M.steel()); b.rotation.x = -Math.PI / 2;
	const keys = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 0.03, 0.22), M.dark(), 60), m4 = new THREE.Matrix4();
	for (let i = 0; i < 60; i++) keys.setMatrixAt(i, m4.makeTranslation(-1.68 + (i % 12) * 0.305, 0.08, -0.95 + Math.floor(i / 12) * 0.27)); g.add(keys);
	const pad = slab(g, 1.3, 0.75, 0.02, 0.06, M.c(0xb9beb6), 0, 0.075, 0.87); pad.rotation.x = -Math.PI / 2;
	g.lid = group(g, 0, 0.06, -1.33); const l = group(g.lid, 0, 1.33, 0);
	slab(l, 4.1, 2.66, 0.09, 0.14, M.steel()); slab(l, 4.02, 2.58, 0.1, 0.12, M.dark()); g.front = face(l, 3.82, 2.39, 0.06, t, 0.056); g.lid.rotation.x = -0.28; return g;
};
export const ring = (p, r, w = 0.03, m = M.glow(), x = 0, y = 0, z = 0) => mesh(p, new THREE.TorusGeometry(r, w, 10, 120), m, x, y, z);
export const ball = (p, r, m, x = 0, y = 0, z = 0) => mesh(p, new THREE.SphereGeometry(r, 32, 20), m, x, y, z);
export const box = (p, w, h, d, m, x = 0, y = 0, z = 0, r = 0.08) => slab(p, w, h, d, Math.min(r, w / 3, h / 3), m, x, y, z);
/** Écran dessiné : fn(ctx, w, h) */
export const draw = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; document.fonts?.ready.then(() => { fn(g, w, h); t.needsUpdate = true; }); return t; };
const S = (n, b = 650) => `${b} ${n}px Sora, sans-serif`;
export const bubble = (txt, mine = true) => draw(640, 220, (g, w, h) => { g.fillStyle = mine ? '#b4e62e' : '#f4f6f1'; g.fillRect(0, 0, w, h); g.fillStyle = '#0b0c0b'; g.font = S(52); g.textBaseline = 'middle'; txt.split('\n').forEach((l, i, a) => g.fillText(l, 44, h / 2 + (i - (a.length - 1) / 2) * 66)); });
export const pay = (ville, somme, op) => draw(420, 900, (g, w, h) => {
	g.fillStyle = '#0b0c0b'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4f6f1'; g.font = S(50); g.fillText(ville, 34, 150); g.font = S(24, 500); g.fillStyle = '#b9beb6'; g.fillText('Nouvelle commande', 34, 196);
	g.fillStyle = '#b4e62e'; g.beginPath(); g.roundRect(30, 240, 360, 220, 30); g.fill(); g.fillStyle = '#0b0c0b'; g.font = S(24); g.fillText(op, 56, 296); g.font = S(54); g.fillText(somme, 56, 372); g.font = S(24, 500); g.fillText('Paiement reçu', 56, 424);
	['Site en ligne', 'Client livré', 'Avis 5 étoiles'].forEach((x, i) => { g.fillStyle = '#20241f'; g.beginPath(); g.roundRect(30, 500 + i * 108, 360, 88, 24); g.fill(); g.fillStyle = '#b4e62e'; g.beginPath(); g.arc(74, 544 + i * 108, 14, 0, 7); g.fill(); g.fillStyle = '#f4f6f1'; g.font = S(26, 600); g.fillText(x, 108, 553 + i * 108); });
});
const ll = (la, lo, r) => { const a = (90 - la) * Math.PI / 180, b = (lo + 180) * Math.PI / 180; return new THREE.Vector3(-r * Math.sin(a) * Math.cos(b), r * Math.cos(a), r * Math.sin(a) * Math.sin(b)); };
/** Globe en points ; Afrique en vert */
export const globe = (p, r = 2) => {
	const g = group(p); ball(g, r * 0.985, M.c(0x161a16)); const o = new THREE.Object3D();
	for (const af of [0, 1]) { const L = LAND.filter((x) => !!x[2] === !!af); const I = new THREE.InstancedMesh(new THREE.CircleGeometry(r * 0.0135, 8), af ? M.glow() : new THREE.MeshBasicMaterial({ color: 0xcfd5cb }), L.length); L.forEach(([a, b], i) => { o.position.copy(ll(a, b, r * 1.004)); o.lookAt(0, 0, 0); o.rotateY(Math.PI); o.updateMatrix(); I.setMatrixAt(i, o.matrix); }); g.add(I); }
	return g;
};
export const at = ll;
export const arc = (p, a, b, r, m = M.glow()) => { const A = ll(...a, r), B = ll(...b, r), mid = A.clone().add(B).multiplyScalar(0.5).setLength(r * (1.15 + A.distanceTo(B) / r * 0.2)); const c = new THREE.QuadraticBezierCurve3(A, mid, B); mesh(p, new THREE.TubeGeometry(c, 40, 0.012, 6), m); return c; };
export const ease = (x) => { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };
export const TAU = Math.PI * 2;
