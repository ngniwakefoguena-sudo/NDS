<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { VisualName } from '$lib/data/images';
	import Stage from './Stage.svelte';

	/* En-tête commun des pages intérieures : texte à gauche, grande image à droite. */
	let { title, text = '', image, children }: { title: string; text?: string; image: VisualName; children?: Snippet } = $props();
</script>

<header class="ph">
	<div class="in">
		<div class="txt">
			<h1>{title}</h1>
			{#if text}<p>{text}</p>{/if}
			{@render children?.()}
		</div>
		<div class="img"><Stage name={image} eager sizes="(min-width: 900px) 46vw, 92vw" /></div>
	</div>
</header>

<style>
	.ph { background: rgb(var(--night)); color: #f4f6f1; padding: 112px 0 1.25rem; }
	.in { max-width: 84rem; margin: 0 auto; padding: 0 1.25rem; display: grid; gap: 2rem; align-items: center; }
	.txt { padding-top: 2rem; }
	h1 { font-size: clamp(1.65rem, 2.5vw, 2.4rem); font-weight: 650; line-height: 1.08; letter-spacing: -0.03em; margin: 0; }
	.txt :global(> p) { margin: 1.2rem 0 0; max-width: 35rem; font-size: 1rem; line-height: 1.6; color: #c9cdc4; }
	.txt :global(> .ctas) { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 1.8rem; }
	.txt :global(> a.b) { margin-top: 1.8rem; }
	.img { aspect-ratio: 5 / 4; border-radius: 28px; overflow: hidden; }
	@media (min-width: 900px) {
		.ph { padding: 132px 0 2rem; }
		.in { grid-template-columns: 1fr 1fr; padding: 0 2rem; gap: 4rem; }
		.txt { padding: 2rem 0; }
	}
</style>
