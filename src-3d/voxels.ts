/**
 * Moteur 3D du site : un seul lot de cubes qui se démonte et se reconstruit d'une forme à l'autre.
 * Compilé à part (static/3d/voxels.js) pour ne pas alourdir le JavaScript des pages :
 * il est chargé après l'affichage, et seulement quand une scène approche de l'écran.
 */
import {
	AdditiveBlending, AmbientLight, BufferAttribute, BufferGeometry, CanvasTexture, Color, DirectionalLight, LineBasicMaterial, LineSegments, Points, PointsMaterial, Sprite, SpriteMaterial, Euler, Group, InstancedMesh, Matrix4, MeshStandardMaterial,
	PerspectiveCamera, Plane, PMREMGenerator, Quaternion, Raycaster, Scene, Vector2, Vector3, WebGLRenderer, NeutralToneMapping
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { shape } from './shapes';

/** Teintes [principale, accent, grise] selon la couleur du fond. */
const TONES: Record<string, [string, string, string]> = {
	neon: ['#b4e62e', '#f4ffe0', '#59614f'],
	tech: ['#262d20', '#b4e62e', '#8f9a84'],
	lime: ['#10130c', '#ffffff', '#6d7266']
};

export interface Options { shape: string; tone?: string; side?: number; still?: boolean }

export function mount(canvas: HTMLCanvasElement, opt: Options) {
	const MAX = 1400;
	const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
	renderer.toneMapping = NeutralToneMapping;
	const scene = new Scene();
	const pm = new PMREMGenerator(renderer);
	scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environmentIntensity = 0.55;
	pm.dispose();
	scene.add(new AmbientLight('#ffffff', 0.35));
	const key = new DirectionalLight('#ffffff', 2.6);
	key.position.set(-6, 10, 12);
	scene.add(key);

	const camera = new PerspectiveCamera(32, 1, 1, 300);
	camera.position.z = 80;
	const group = new Group();
	scene.add(group);

	const geo = new RoundedBoxGeometry(0.94, 0.94, 0.94, 1, 0.11);
	const mat = new MeshStandardMaterial({ roughness: 0.3, metalness: 0.45 });
	// Les cubes clairs (vert, blanc) émettent leur propre lumière
	mat.onBeforeCompile = (sh) => {
		sh.fragmentShader = sh.fragmentShader.replace(
			'#include <emissivemap_fragment>',
			'#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor.rgb * smoothstep(0.32, 0.75, vColor.g) * 0.62;'
		);
	};
	const mesh = new InstancedMesh(geo, mat, MAX);
	mesh.frustumCulled = false;
	group.add(mesh);

	// Décor : halo, sol quadrillé qui avance, poussière lumineuse (sauf sur fond vert)
	const space = opt.tone !== 'lime';
	const glowC = document.createElement('canvas');
	glowC.width = glowC.height = 128;
	const gx = glowC.getContext('2d')!, gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
	gr.addColorStop(0, 'rgba(150,200,30,.55)'); gr.addColorStop(0.4, 'rgba(110,160,20,.2)'); gr.addColorStop(1, 'rgba(60,90,10,0)');
	gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
	const glow = new Sprite(new SpriteMaterial({ map: new CanvasTexture(glowC), blending: AdditiveBlending, depthWrite: false, transparent: true }));
	glow.position.z = -20;
	const G = 46, STEP = 7, pts: number[] = [], tint: number[] = [];
	const fade = (x: number, z: number) => Math.max(0, 1 - Math.abs(x) / (G * STEP * 0.5)) * Math.max(0, Math.min(1, (z + 170) / 170));
	const seg = (x0: number, z0: number, x1: number, z1: number) => {
		pts.push(x0, 0, z0, x1, 0, z1);
		for (const [x, z] of [[x0, z0], [x1, z1]]) { const k = fade(x, z) * 0.36; tint.push(0.45 * k, 0.72 * k, 0.1 * k); }
	};
	for (let i = -G / 2; i <= G / 2; i++) for (let j = -25; j < 10; j++) seg(i * STEP, j * STEP, i * STEP, (j + 1) * STEP);
	for (let j = -25; j <= 10; j++) for (let i = -G / 2; i < G / 2; i++) seg(i * STEP, j * STEP, (i + 1) * STEP, j * STEP);
	const floorGeo = new BufferGeometry();
	floorGeo.setAttribute('position', new BufferAttribute(new Float32Array(pts), 3));
	floorGeo.setAttribute('color', new BufferAttribute(new Float32Array(tint), 3));
	const floor = new LineSegments(floorGeo, new LineBasicMaterial({ vertexColors: true, blending: AdditiveBlending, transparent: true, depthWrite: false }));
	const dust = new Float32Array(260 * 3);
	for (let i = 0; i < dust.length; i += 3) { dust[i] = (Math.random() - 0.5) * 150; dust[i + 1] = (Math.random() - 0.5) * 70; dust[i + 2] = -70 + Math.random() * 100; }
	const dustGeo = new BufferGeometry();
	dustGeo.setAttribute('position', new BufferAttribute(dust, 3));
	const stars = new Points(dustGeo, new PointsMaterial({ color: '#b4e62e', size: 0.35, transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }));
	if (space) scene.add(glow, floor, stars);

	const f = (n = MAX, k = 3) => new Float32Array(n * k);
	const from = f(), to = f(), cur = f(), sFrom = f(MAX, 1), sTo = f(MAX, 1), sCur = f(MAX, 1);
	const cFrom = f(), cTo = f(), cCur = f(), dir = f(), wait = f(MAX, 1);
	let seed = 7;
	const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
	const order = Array.from({ length: MAX }, (_, i) => i);
	for (let i = MAX - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
	for (let i = 0; i < MAX; i++) {
		const a = rnd() * 6.283, u = rnd() * 2 - 1, r = Math.sqrt(1 - u * u);
		dir.set([r * Math.cos(a), u, r * Math.sin(a)], i * 3);
		wait[i] = rnd();
		// Départ : nuage éparpillé
		const d = 34 + rnd() * 26;
		cur.set([dir[i * 3] * d, dir[i * 3 + 1] * d, dir[i * 3 + 2] * d * 0.6], i * 3);
	}

	let t = 0, burst = 0, side = opt.side ?? 0, sideNow = side, running = false, raf = 0, last = 0, clock = 0;
	const still = !!opt.still;
	const col = new Color();

	function setShape(name: string, tone = 'neon') {
		const cells = shape(name), tones = (TONES[tone] ?? TONES.neon).map((c) => { col.set(c); return [col.r, col.g, col.b]; });
		from.set(cur); sFrom.set(sCur); cFrom.set(cCur);
		for (let k = 0; k < MAX; k++) {
			const i = order[k], c = cells[k];
			if (c) { to.set([c[0], c[1], c[2]], i * 3); sTo[i] = 1; cTo.set(tones[c[3]], i * 3); }
			else {
				// Cubes en trop : quelques-uns flottent autour, les autres disparaissent
				const floats = k < cells.length + 26, d = floats ? 17 + wait[i] * 9 : 8;
				to.set([Math.max(-15, Math.min(15, dir[i * 3] * d)), dir[i * 3 + 1] * d, dir[i * 3 + 2] * d * 0.5], i * 3);
				sTo[i] = floats ? 0.35 + wait[i] * 0.5 : 0;
				cTo.set(tones[k % 3], i * 3);
			}
		}
		t = still ? 1 : 0;
		if (still) draw(0);
	}

	const pointer = new Vector2(9, 9), soft = new Vector2(0, 0), ray = new Raycaster(), plane = new Plane(new Vector3(0, 0, 1), 0);
	const hit = new Vector3(999, 999, 0), n = new Vector3(), q = new Quaternion(), e = new Euler(), p = new Vector3(), s = new Vector3(), m = new Matrix4();
	const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

	function draw(dt: number) {
		clock += dt;
		t = Math.min(1, t + dt / 1.7);
		burst *= Math.exp(-dt * 3.2);
		sideNow += (side - sideNow) * Math.min(1, dt * 3 + (still ? 1 : 0));
		soft.x += ((Math.abs(pointer.x) > 1 ? 0 : pointer.x) - soft.x) * Math.min(1, dt * 3);
		soft.y += ((Math.abs(pointer.y) > 1 ? 0 : pointer.y) - soft.y) * Math.min(1, dt * 3);

		const vh = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360), vw = vh * camera.aspect;
		const split = side !== 0;
		const fit = Math.min((split ? vw * 0.4 : vw * 0.8) / 30, (vh * (split ? 0.62 : 0.72)) / 27);
		group.scale.setScalar(fit);
		group.position.set(sideNow * vw * 0.235, split ? -vh * 0.03 : 0, 0);
		group.rotation.set(0.16 - soft.y * 0.22 + Math.sin(clock * 0.5) * 0.04, -0.42 * (split ? Math.sign(side) : 1) + Math.sin(clock * 0.42) * 0.26 + soft.x * 0.4, 0);
		group.updateMatrixWorld();
		glow.position.x = group.position.x;
		glow.scale.setScalar(fit * 62);
		floor.position.set(0, -vh * 0.4, (clock * 5) % STEP);
		floor.rotation.x = 0.06;
		stars.rotation.y = clock * 0.012 + soft.x * 0.05;
		stars.position.y = Math.sin(clock * 0.2) * 2;
		const scan = ((clock * 13) % 90) - 35;

		hit.set(999, 999, 0);
		if (!still && Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1) {
			ray.setFromCamera(pointer, camera);
			n.set(0, 0, 1).applyQuaternion(group.quaternion);
			plane.setFromNormalAndCoplanarPoint(n, group.position);
			if (ray.ray.intersectPlane(plane, hit)) group.worldToLocal(hit); else hit.set(999, 999, 0);
		}

		for (let i = 0; i < MAX; i++) {
			const j = i * 3, k = ease(Math.max(0, Math.min(1, (t * 1.5 - wait[i] * 0.5)))), arc = Math.sin(k * Math.PI);
			let x = from[j] + (to[j] - from[j]) * k, y = from[j + 1] + (to[j + 1] - from[j + 1]) * k, z = from[j + 2] + (to[j + 2] - from[j + 2]) * k;
			cur[j] = x; cur[j + 1] = y; cur[j + 2] = z;
			sCur[i] = sFrom[i] + (sTo[i] - sFrom[i]) * k;
			const sw = arc * (5 + wait[i] * 9) + burst * (6 + wait[i] * 16);
			x += dir[j] * sw; y += dir[j + 1] * sw; z += dir[j + 2] * sw;
			// Les cubes s'écartent autour du pointeur
			const dx = x - hit.x, dy = y - hit.y, d2 = dx * dx + dy * dy;
			let push = 0;
			if (d2 < 30) { push = 1 - d2 / 30; z += push * push * 4.5; }
			if (sTo[i] < 1) y += Math.sin(clock * 0.8 + wait[i] * 20) * 0.8;
			const spin = arc * 3 + burst * 4 + push * 0.5;
			q.setFromEuler(e.set(dir[j] * spin, dir[j + 1] * spin, dir[j + 2] * spin));
			m.compose(p.set(x, y, z), q, s.setScalar(Math.max(0.0001, sCur[i])));
			mesh.setMatrixAt(i, m);
			for (let a = 0; a < 3; a++) cCur[j + a] = cFrom[j + a] + (cTo[j + a] - cFrom[j + a]) * k;
			// Faisceau de scan qui balaie la forme en diagonale
			const beam = space ? Math.max(0, 1 - Math.abs(cur[j] + cur[j + 1] * 0.5 - scan) / 2.2) : 0, g = 1 + beam * 1.3;
			mesh.setColorAt(i, col.setRGB(cCur[j] * g + beam * 0.1, cCur[j + 1] * g + beam * 0.2, cCur[j + 2] * g));
		}
		mesh.instanceMatrix.needsUpdate = true;
		if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
		renderer.render(scene, camera);
	}

	function loop(now: number) {
		if (!running) return;
		draw(Math.min(0.05, (now - last) / 1000));
		last = now;
		raf = requestAnimationFrame(loop);
	}
	function play(on: boolean) {
		if (still || on === running) return;
		running = on;
		if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
	}

	function resize() {
		const w = canvas.clientWidth, h = canvas.clientHeight;
		if (!w || !h) return;
		renderer.setPixelRatio(Math.min(devicePixelRatio, w < 800 ? 1.75 : 1.5));
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
		if (!running) draw(0);
	}
	const move = (ev: PointerEvent) => {
		const r = canvas.getBoundingClientRect();
		pointer.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
	};
	const away = () => pointer.set(9, 9);
	const up = (ev: PointerEvent) => { if (ev.pointerType === 'touch') away(); };
	const lost = (ev: Event) => { ev.preventDefault(); play(false); canvas.style.visibility = 'hidden'; };

	const ro = new ResizeObserver(resize);
	const io = new IntersectionObserver((en) => play(en[en.length - 1].isIntersecting && !document.hidden));
	const vis = () => { if (document.hidden) play(false); else { const r = canvas.getBoundingClientRect(); play(r.bottom > 0 && r.top < innerHeight); } };
	setShape(opt.shape, opt.tone);
	ro.observe(canvas);
	io.observe(canvas);
	if (!still) {
		addEventListener('pointermove', move, { passive: true });
		document.documentElement.addEventListener('pointerleave', away);
		addEventListener('pointerup', up);
		document.addEventListener('visibilitychange', vis);
	}
	canvas.addEventListener('webglcontextlost', lost);

	return {
		setShape,
		setSide(v: number) { side = v; if (!running) draw(0); },
		/** Fait éclater la forme, qui se reconstruit aussitôt. */
		burst() { if (!still) burst = 1; },
		/** Avance l'animation à la main (tests, captures). */
		step(dt: number) { play(false); draw(dt); },
		destroy() {
			play(false); ro.disconnect(); io.disconnect();
			removeEventListener('pointermove', move);
			removeEventListener('pointerup', up);
			document.documentElement.removeEventListener('pointerleave', away);
			document.removeEventListener('visibilitychange', vis);
			geo.dispose(); mat.dispose(); floorGeo.dispose(); dustGeo.dispose(); glow.material.map?.dispose(); mesh.dispose(); scene.environment?.dispose(); renderer.dispose();
		}
	};
}
