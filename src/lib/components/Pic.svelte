<script lang="ts">
	import { scenes3d } from '$lib/data/scenes3d';
	import { visuals, type VisualName } from '$lib/data/images';
	/* Image responsive : le navigateur ne télécharge que la taille utile. */
	let { name, alt = '', sizes = '100vw', eager = false }: { name: VisualName; alt?: string; sizes?: string; eager?: boolean } = $props();
	const v = $derived(visuals[name]);
	// Images tirées des scènes 3D dans /3d/p, les autres dans /images/nds
	const dir = $derived(name in scenes3d ? '/3d/p' : '/images/nds');
	// Image refaite après publication : on change son adresse, car les navigateurs gardent l'ancienne un an
	const v2 = $derived(name === '3d-boutique' ? '?v=2' : '');
</script>

<img
	src="{dir}/{name}-900.webp{v2}"
	srcset={v.sizes.map((w) => `${dir}/${name}-${w}.webp${v2} ${w}w`).join(', ')}
	{sizes} {alt} width={v.w} height={v.h}
	loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'auto' : 'async'} fetchpriority={eager ? 'high' : 'auto'}
/>

<style>
	img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
