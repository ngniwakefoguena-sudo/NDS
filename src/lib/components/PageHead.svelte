<script lang="ts">
	import type { Snippet } from 'svelte';
	import Voxel from './Voxel.svelte';

	/* En-tête commun des pages intérieures : titre à gauche, objet 3D à droite. */
	let { title, text = '', shape, children }: { title: string; text?: string; shape: string; children?: Snippet } = $props();
	/* Les objets pleins sont en métal sombre, les objets fins en cubes lumineux */
	const tone = $derived(['nds', 'nodes', 'bars', 'cursor', 'funnel'].includes(shape) ? 'neon' : 'tech');
</script>

<header class="ph">
	<div class="in">
		<div class="txt">
			<h1>{title}</h1>
			{#if text}<p>{text}</p>{/if}
			{@render children?.()}
		</div>
		<div class="obj"><Voxel {shape} tone={tone} /></div>
	</div>
</header>

<style>
	.ph { position: relative; background: rgb(var(--night)); color: #f2f5ec; padding-top: 104px; overflow: hidden; border-bottom: 1px solid rgb(var(--lime) / 0.5); box-shadow: 0 0 40px rgb(var(--lime) / 0.16); }
	.in { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; display: grid; align-items: center; }
	.obj { height: 16rem; order: -1; margin: 0 -1.25rem; }
	.txt { padding: 0 0 2.75rem; }
	h1 { font-size: clamp(2.7rem, 6.4vw, 5.2rem); font-weight: 750; line-height: 0.98; letter-spacing: -0.01em; margin: 0; animation: tip 0.9s cubic-bezier(0.2, 0.9, 0.25, 1) both; transform-origin: 0 100%; }
	.txt :global(> p) { margin: 1.1rem 0 0; max-width: 36rem; font-size: 1.1rem; line-height: 1.55; }
	.txt :global(> .ctas) { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.7rem; }
	.txt :global(> a.b) { margin-top: 1.7rem; }
	@media (min-width: 900px) {
		.in { grid-template-columns: 1.1fr 0.9fr; padding: 0 2rem; gap: 2rem; }
		.obj { order: 0; height: 32rem; margin: 0 -14rem 0 -10rem; -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%); mask-image: linear-gradient(90deg, transparent, #000 22%); }
		.txt { position: relative; z-index: 1; }
		.txt { padding: 3rem 0; }
	}
	@keyframes tip { from { opacity: 0; transform: perspective(900px) rotateX(-55deg) translateY(30px); } }
</style>
