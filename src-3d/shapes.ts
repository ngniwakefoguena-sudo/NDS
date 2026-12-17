/** Formes en cubes. Chaque cube : [x, y, z, teinte]. Teintes : 0 principale, 1 accent, 2 grise. */
export type Cell = [number, number, number, number];

const centre = (c: Cell[]): Cell[] => {
	const m = [0, 1, 2].map((k) => {
		let lo = 1e9, hi = -1e9;
		for (const v of c) { lo = Math.min(lo, v[k]); hi = Math.max(hi, v[k]); }
		return (lo + hi) / 2;
	});
	return c.map((v) => [v[0] - m[0], v[1] - m[1], v[2] - m[2], v[3]]);
};

/** Ensemble de cubes : le dernier posé sur une case remplace le précédent. */
class Grid {
	m = new Map<string, Cell>();
	put(x: number, y: number, z: number, c: number) { this.m.set(`${x},${y},${z}`, [x, y, z, c]); return this; }
	rect(x0: number, y0: number, x1: number, y1: number, z: number, c: number, round = 0) {
		for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
			const dx = Math.min(x - x0, x1 - x), dy = Math.min(y - y0, y1 - y);
			if (round && dx + dy < round) continue;
			this.put(x, y, z, c);
		}
		return this;
	}
	edge(x0: number, y0: number, x1: number, y1: number, z: number, c: number) {
		for (let x = x0; x <= x1; x++) this.put(x, y0, z, c).put(x, y1, z, c);
		for (let y = y0; y <= y1; y++) this.put(x0, y, z, c).put(x1, y, z, c);
		return this;
	}
	box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: number) {
		for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++)
			if (x === x0 || x === x1 || y === y0 || y === y1 || z === z0 || z === z1) this.put(x, y, z, c);
		return this;
	}
	art(rows: string[], x0: number, yTop: number, z: number, c: number) {
		rows.forEach((r, j) => [...r].forEach((ch, i) => ch === '#' && this.put(x0 + i, yTop - j, z, c)));
		return this;
	}
	done() { return centre([...this.m.values()]); }
}

const N = ['##...##', '###..##', '###..##', '####.##', '##.#.##', '##.#.##', '##.####', '##..###', '##..###', '##...##'];
const D = ['#####.', '######', '##..##', '##..##', '##..##', '##..##', '##..##', '##..##', '######', '#####.'];
const S = ['.####.', '######', '##..##', '##....', '#####.', '.#####', '....##', '##..##', '######', '.####.'];

const make: Record<string, () => Cell[]> = {
	// Le logo : trois lettres dans un cadre ouvert sur deux côtés
	nds() {
		const g = new Grid();
		for (const z of [0, 1, 2]) g.art(N, 4, 16, z, 0).art(D, 13, 16, z, 0).art(S, 21, 16, z, 0);
		for (const z of [0, 1]) {
			for (let x = 0; x <= 29; x++) g.put(x, 23, z, 2);
			for (let y = 0; y <= 23; y++) g.put(29, y, z, 2);
			for (let y = 12; y <= 23; y++) g.put(0, y, z, 2);
			for (let x = 15; x <= 29; x++) g.put(x, 0, z, 2);
		}
		return g.done();
	},
	site() {
		const g = new Grid().rect(0, 0, 29, 20, 0, 0).edge(0, 0, 29, 20, 1, 2);
		g.rect(1, 18, 28, 19, 1, 2).put(2, 19, 2, 1).put(4, 19, 2, 1).put(6, 19, 2, 1);
		g.rect(3, 14, 13, 15, 1, 2).rect(3, 12, 10, 12, 1, 2).rect(3, 9, 7, 10, 1, 1).rect(3, 9, 7, 10, 2, 1);
		g.rect(17, 9, 26, 16, 1, 1).rect(18, 10, 25, 15, 2, 1);
		for (const x of [3, 11, 19]) g.rect(x, 2, x + 6, 6, 1, 2).rect(x, 2, x + 6, 6, 2, 2);
		return g.done();
	},
	phone() {
		const g = new Grid().rect(0, 0, 14, 27, 0, 0, 2);
		for (const z of [1, 2]) for (let y = 0; y <= 27; y++) { const c = Math.max(0, 2 - Math.min(y, 27 - y)); for (let x = c; x <= 14 - c; x++) if (x - c < 1 || 14 - c - x < 1 || y < 2 || y > 25) g.put(x, y, z, 0); }
		g.rect(1, 2, 13, 25, 2, 2);
		g.rect(5, 24, 9, 24, 3, 0);
		for (const [i, y] of [19, 15, 11].entries()) for (const [j, x] of [2, 6, 10].entries())
			g.rect(x, y, x + 2, y + 2, 3, (i + j) % 2 ? 0 : 1).rect(x, y, x + 2, y + 2, 4, (i + j) % 2 ? 0 : 1);
		g.rect(2, 4, 12, 7, 3, 1).rect(2, 4, 12, 7, 4, 1);
		return g.done();
	},
	chat() {
		const g = new Grid();
		for (const z of [0, 1]) {
			g.rect(0, 10, 22, 23, z, 0, 3).rect(3, 8, 6, 9, z, 0).rect(3, 6, 4, 7, z, 0);
			g.rect(15, 0, 29, 7, z + 3, 1, 2).rect(25, -2, 27, -1, z + 3, 1);
		}
		for (const x of [5, 10, 15]) g.rect(x, 15, x + 2, 17, 2, 1).rect(x, 15, x + 2, 17, 3, 1);
		g.rect(18, 4, 26, 4, 5, 0).rect(18, 2, 23, 2, 5, 0);
		return g.done();
	},
	nodes() {
		const g = new Grid();
		const line = (a: number[], b: number[]) => {
			const n = Math.max(...a.map((v, k) => Math.abs(v - b[k])));
			for (let i = 0; i <= n; i++) g.put(...(a.map((v, k) => Math.round(v + ((b[k] - v) * i) / n)) as [number, number, number]), 2);
		};
		const ends = [[-13, 8, 3], [-13, -8, -3], [13, 9, -4], [14, -1, 4], [11, -10, 0], [0, 12, 0]];
		ends.forEach((e) => line([0, 0, 0], e));
		ends.forEach(([x, y, z], i) => g.box(x - 2, y - 2, z - 2, x + 2, y + 2, z + 2, i % 2 ? 1 : 0));
		g.box(-3, -3, -3, 3, 3, 3, 0);
		return g.done();
	},
	bars() {
		const g = new Grid();
		[4, 7, 11, 16, 23].forEach((h, i) => g.box(i * 6, 0, 0, i * 6 + 3, h, 3, i === 4 ? 1 : 0));
		for (let x = -1; x <= 28; x++) g.put(x, -2, 1, 2).put(x, -2, 2, 2);
		return g.done();
	},
	funnel() {
		const g = new Grid();
		for (let y = 0; y <= 20; y++) {
			const r = y < 7 ? 2 : 2 + (y - 7) * 0.85;
			const n = Math.ceil(r * 6);
			for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; g.put(Math.round(Math.cos(a) * r), y, Math.round(Math.sin(a) * r), y % 5 === 4 ? 2 : 0); }
		}
		for (const [x, y, z] of [[-6, 23, 2], [3, 25, -3], [7, 22, 4], [-1, 22, 5], [0, -4, 0]]) g.box(x - 1, y - 1, z - 1, x + 1, y + 1, z + 1, 1);
		return g.done();
	},
	envelope() {
		const g = new Grid().rect(0, 0, 29, 19, 0, 0).rect(0, 0, 29, 19, 1, 0).edge(0, 0, 29, 19, 2, 2);
		for (let i = 0; i <= 14; i++) { const y = 19 - Math.round(i * 0.75); for (const d of [0, 1]) g.put(i, y - d, 3, 1).put(29 - i, y - d, 3, 1); }
		return g.done();
	},
	page() {
		const g = new Grid().rect(0, 0, 19, 25, 0, 0).rect(4, -3, 23, 22, -3, 2);
		g.rect(2, 15, 17, 23, 1, 1).rect(2, 11, 15, 12, 1, 2);
		for (const y of [8, 6, 4, 2]) g.rect(2, y, y === 2 ? 10 : 17, y, 1, 2);
		return g.done();
	},
	data() {
		const g = new Grid();
		for (let y = 0; y <= 22; y++) {
			if (y % 8 === 7) continue;
			const cap = y % 8 === 6;
			for (let x = -9; x <= 9; x++) for (let z = -9; z <= 9; z++) {
				const d = Math.hypot(x, z);
				if (d <= 9.3 && (d > 8.3 || (cap && y > 20))) g.put(x, y, z, cap ? 1 : 0);
			}
		}
		return g.done();
	},
	cap() {
		const g = new Grid();
		for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) if (Math.abs(x) + Math.abs(z) <= 14) g.put(x, 8, z, 0);
		for (let y = 1; y <= 7; y++) for (let a = 0; a < 44; a++) g.put(Math.round(Math.cos(a / 7) * 6), y, Math.round(Math.sin(a / 7) * 6), 2);
		for (let x = 0; x <= 11; x++) g.put(x, 9, 2, 1);
		for (let y = -3; y <= 8; y++) g.put(12, y, 2, 1);
		g.box(11, -7, 1, 13, -4, 3, 1);
		return g.done();
	},
	cursor() {
		const g = new Grid();
		for (const z of [0, 1]) {
			for (let y = 0; y <= 17; y++) g.rect(0, 20 - y, Math.round(y * 0.75), 20 - y, z, 0);
			for (let i = 0; i <= 9; i++) g.rect(5 + Math.round(i / 2), 5 - i, 8 + Math.round(i / 2), 5 - i, z, 0);
		}
		g.edge(-8, -7, 21, 23, -3, 2);
		for (const [x, y] of [[-8, -7], [21, -7], [-8, 23], [21, 23]]) g.box(x - 1, y - 1, -4, x + 1, y + 1, -2, 1);
		return g.done();
	},
	server() {
		const g = new Grid();
		for (const y of [0, 8, 16]) {
			g.box(0, y, 0, 23, y + 5, 3, 0);
			g.rect(2, y + 2, 4, y + 3, 4, 1).rect(6, y + 2, 7, y + 3, 4, 1).rect(12, y + 2, 21, y + 2, 4, 2).rect(12, y + 4, 21, y + 4, 4, 2);
		}
		return g.done();
	},
	globe() {
		const g = new Grid(), R = 12;
		for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) for (let z = -R; z <= R; z++) {
			const d = Math.hypot(x, y, z);
			if (Math.abs(d - R) > 0.5) continue;
			const lon = Math.atan2(z, x), lat = Math.asin(y / d);
			const land = Math.sin(lon * 2 + 1) * Math.cos(lat * 3) + Math.sin(lon * 3 - lat * 4) * 0.6 > 0.35;
			if (land) g.put(x, y, z, 1);
			else if ((x + y + z) % 2 === 0) g.put(x, y, z, 0);
		}
		return g.done();
	},
	calc() {
		const g = new Grid().rect(0, 0, 18, 25, 0, 0, 1).rect(0, 0, 18, 25, 1, 0, 1).rect(2, 19, 16, 23, 2, 2);
		for (const [i, x] of [2, 6, 10, 14].entries()) for (const y of [2, 6, 10, 14])
			g.rect(x, y, x + 2, y + 2, 2, i === 3 ? 1 : 2).rect(x, y, x + 2, y + 2, 3, i === 3 ? 1 : 2);
		return g.done();
	}
};

const cache: Record<string, Cell[]> = {};
export const shape = (name: string): Cell[] => (cache[name] ??= (make[name] ?? make.nds)());
