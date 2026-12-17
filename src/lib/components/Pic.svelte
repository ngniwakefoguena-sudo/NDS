<script lang="ts">
	import { visuals, type VisualName } from '$lib/data/images';
	/* Image responsive : le navigateur ne télécharge que la taille utile. */
	let { name, alt = '', sizes = '100vw', eager = false }: { name: VisualName; alt?: string; sizes?: string; eager?: boolean } = $props();
	const v = $derived(visuals[name]);
</script>

<img
	src="/images/nds/{name}-900.webp"
	srcset={v.sizes.map((w) => `/images/nds/${name}-${w}.webp ${w}w`).join(', ')}
	{sizes} {alt} width={v.w} height={v.h}
	loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'auto' : 'async'} fetchpriority={eager ? 'high' : 'auto'}
/>

<style>
	img { display: block; width: 100%; height: 100%; object-fit: cover; }
</style>
