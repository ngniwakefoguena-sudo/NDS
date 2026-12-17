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
		return null; // Pas de WebGL : la page reste complète sans la scène
	}
}
