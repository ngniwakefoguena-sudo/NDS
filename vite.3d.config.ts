import { defineConfig } from 'vite';

/* Compile le moteur 3D dans static/3d/voxels.js (lancé automatiquement par « npm run build »). */
export default defineConfig({
	publicDir: false,
	build: {
		outDir: 'static/3d',
		emptyOutDir: true,
		lib: { entry: 'src-3d/voxels.ts', formats: ['es'], fileName: () => 'voxels.js' }
	}
});
