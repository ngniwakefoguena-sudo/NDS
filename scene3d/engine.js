/* Moteur 3D du site (three.js). Un seul contexte WebGL dessine toutes les scènes visibles,
   puis chaque image est copiée dans le <canvas> de la page : fonctionne avec autant de scènes que voulu, y compris sur iPhone.
   Compilation : npm run 3d  →  static/3d/engine-<version>.js */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { scenes } from './scenes.js';

let R, env;
const live = new Set();
const loader = new THREE.TextureLoader();
const cache = new Map();

let wanted = null; // images demandées par la scène en cours de création
export const tex = (n) => {
	wanted?.add(n);
	if (!cache.has(n)) {
		const t = loader.load(`/3d/t/${n}.webp`);
		t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
		cache.set(n, t);
	}
	return cache.get(n);
};

function boot() {
	if (R) return;
	R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
	R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0;
	const p = new THREE.PMREMGenerator(R);
	env = p.fromScene(new RoomEnvironment(), 0.04).texture;
}

// q : finesse de l'image ; half : une image sur deux. Réglés selon le temps de calcul réel, pas selon la cadence
// (un iPhone en mode économie d'énergie limite la cadence à 30 images/s sans être à la peine).
let last = 0, cost = 0, q = 1, half = false, n = 0;
function loop(now) {
	if (!live.size) { last = 0; return; }
	requestAnimationFrame(loop);
	if (half && n++ % 2) return;
	const dt = Math.min(0.06, last ? (now - last) / 1000 : 0.016); last = now;
	if (document.hidden) return;
	const a = performance.now(); let any = false;
	for (const s of live) if (s.visible) { s.frame(dt); any = true; }
	if (!any) return;
	cost += (performance.now() - a - cost) * 0.06;
	if (cost > 11) { if (q > 0.7) q -= 0.2; else half = true; cost = 6; }
}

/** Affiche une scène dans un canvas. options : auto (bouge seule), still (temps figé, pour les images fixes) */
export function mount(canvas, name, { auto = true, still = null, start = 0, touch = true, step = 0, en = false, onready = () => {} } = {}) {
	boot();
	const make = scenes[name];
	if (!make) throw new Error('scène inconnue : ' + name);
	const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 0.55;
	const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
	const root = new THREE.Group(); scene.add(root);
	const k = new THREE.DirectionalLight(0xffffff, 2.2); k.position.set(4, 6, 6); scene.add(k);
	const l = new THREE.PointLight(0xb4e62e, 60, 30); l.position.set(-5, 2, 3); scene.add(l);
	const l2 = new THREE.PointLight(0xb4e62e, 35, 30); l2.position.set(5, -2, -4); scene.add(l2);
	const api = { cam: [0, 0.6, 9.5], look: [0, 0, 0], sway: 0.35, spin: 0, step, en };
	wanted = new Set(); const update = make(root, api); const mine = [...wanted].map((n) => cache.get(n)); wanted = null;
	const g = canvas.getContext('2d');
	let t = still ?? start, yaw = 0, vy = 0, pitch = 0, drag = null, px = 0, py = 0, tx = 0, ty = 0, W = 0, H = 0, first = true;

	const size = () => {
		const d = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 500 ? 2 : 1.6) * q;
		const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
		if (w && h && (w !== W || h !== H)) { W = canvas.width = w; H = canvas.height = h; cam.aspect = w / h; cam.fov = w / h < 1.15 ? 32 * Math.min(1.5, 1.2 / (w / h)) : 32; cam.updateProjectionMatrix(); }
	};
	const inst = {
		visible: false, go: false,
		frame(dt) {
			if (!inst.go) return; size(); if (!W) return;
			if (auto && still === null) t += dt;
			if (!drag) { vy *= Math.pow(0.04, dt); yaw += vy * dt; yaw += (0 - yaw) * Math.min(1, dt * (Math.abs(vy) < 0.15 ? 0.6 : 0)); pitch += (0 - pitch) * Math.min(1, dt * 1.2); }
			px += (tx - px) * Math.min(1, dt * 4); py += (ty - py) * Math.min(1, dt * 4);
			const r = canvas.getBoundingClientRect(), sc = still !== null ? 0 : (r.top + r.height / 2) / window.innerHeight - 0.5;
			root.rotation.y = api.spin * t + Math.sin(t * 0.55) * api.sway + yaw + px * 0.35 - sc * 0.25;
			root.rotation.x = pitch + py * 0.18 + sc * 0.18;
			update(t, dt);
			cam.position.set(...api.cam); cam.lookAt(...api.look);
			const b = R.getSize(new THREE.Vector2());
			if (b.x < W || b.y < H) R.setSize(Math.max(b.x, W), Math.max(b.y, H), false);
			const full = R.getSize(b);
			R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.setScissorTest(true); R.setClearColor(0, 0); R.clear();
			R.render(scene, cam);
			g.clearRect(0, 0, W, H); g.drawImage(R.domElement, 0, full.y - H, W, H, 0, 0, W, H);
			if (first && W) { first = false; inst.ready.then(onready); }
		}
	};
	inst.ready = Promise.all(mine.map((x) => x.image?.complete ? 0 : new Promise((ok) => { const c = setInterval(() => x.image && (clearInterval(c), ok()), 40); setTimeout(() => { clearInterval(c); ok(); }, 6000); })));

	// Préparation de la scène en arrière-plan : la page reste fluide pendant ce temps
	inst.ready.then(() => R.compileAsync ? R.compileAsync(scene, cam) : 0).catch(() => {}).then(() => { inst.go = true; });

	const down = (e) => { drag = { x: e.clientX, y: e.clientY }; vy = 0; canvas.setPointerCapture?.(e.pointerId); };
	const move = (e) => {
		const r = canvas.getBoundingClientRect();
		if (e.pointerType === 'mouse') { tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; }
		if (!drag) return;
		const d = (e.clientX - drag.x) * 0.011; yaw += d; vy = d * 45; pitch = Math.max(-0.5, Math.min(0.5, pitch + (e.clientY - drag.y) * 0.004)); drag = { x: e.clientX, y: e.clientY };
	};
	const up = () => { drag = null; };
	const out = () => { tx = ty = 0; };
	const L = [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['pointerleave', out]];
	if (touch) L.forEach(([a, b]) => canvas.addEventListener(a, b));
	const io = new IntersectionObserver((es) => { inst.visible = es[es.length - 1].isIntersecting; }, { rootMargin: '80px' });
	io.observe(canvas);
	if (!live.size) requestAnimationFrame(loop);
	live.add(inst);
	return {
		setAuto: (v) => { auto = v; },
		setStep: (n) => { api.step = n; },
		destroy() {
			live.delete(inst); io.disconnect(); L.forEach(([a, b]) => canvas.removeEventListener(a, b));
			scene.traverse((o) => { o.geometry?.dispose(); [].concat(o.material || []).forEach((m) => m.dispose()); });
		}
	};
}
