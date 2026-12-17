/**
 * Accès au moteur 3D (source : src-3d/, compilé dans static/3d/voxels.js).
 * Chargé à la demande : les pages restent rapides et lisibles même sans 3D.
 */
export interface VoxelScene {
	setShape(name: string, tone?: string): void;
	setSide(v: number): void;
	burst(): void;
	step(dt: number): void;
	destroy(): void;
}
const VERSION = '4';

export async function mountVoxels(canvas: HTMLCanvasElement, opt: { shape: string; tone?: string; side?: number }): Promise<VoxelScene | null> {
	try {
		const url = `/3d/voxels.js?v=${VERSION}`;
		const engine = await import(/* @vite-ignore */ url);
		if (!canvas.isConnected) return null;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const scene: VoxelScene = engine.mount(canvas, { ...opt, still });
		((window as any).__voxels ??= []).push(scene);
		canvas.classList.add('on');
		return scene;
	} catch {
		return canvas.isConnected ? fallback(canvas, opt) : null;
	}
}

/** Navigateur sans 3D (WebGL absent) : image fixe de la même forme, à la même place. */
function fallback(canvas: HTMLCanvasElement, opt: { shape: string; tone?: string; side?: number }): VoxelScene {
	const st = canvas.style;
	st.backgroundRepeat = 'no-repeat';
	const setShape = (name: string, tone = 'neon') => { st.backgroundImage = `url(/images/3d/${name}-${tone}.webp)`; };
	const setSide = (v: number) => {
		st.backgroundSize = v ? 'auto 84%' : 'contain';
		st.backgroundPosition = v > 0 ? '100% 50%' : v < 0 ? '0% 50%' : '50% 50%';
	};
	setShape(opt.shape, opt.tone);
	setSide(opt.side ?? 0);
	canvas.classList.add('on');
	const none = () => {};
	return { setShape, setSide, burst: none, step: none, destroy: none };
}
