<script lang="ts">
	import PageHead from '$lib/components/PageHead.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import type { PageData } from './$types';
	import { ArrowUpRight } from 'lucide-svelte';

	let { data }: { data: PageData } = $props();

	function formatDate(d: string) {
		return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
	}
</script>

<Seo
	title="Blog : création de site, SEO, agents IA et automatisation"
	description="Guides pratiques pour créer votre site internet, être visible sur Google, utiliser les agents IA et automatiser vos tâches. Nouveaux articles chaque semaine."
/>

<PageHead title="Blog : site internet, SEO et IA" text="Guides pratiques sur le web, le mobile, l’IA et l’automatisation, écrits pour les entreprises." image="blog">
	<p class="count"><strong>{data.posts.length} articles</strong> publiés</p>
</PageHead>

<div class="relative pt-14 pb-24">

	<div class="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">


		{#if data.posts.length === 0}
			<p class="text-center text-muted py-20">Aucun article pour l'instant.</p>
		{:else}
			<div class="flex flex-col gap-5">
				{#each data.posts as post}
					<a href="/blog/{post.slug}" class="post-card group rounded-3xl p-6 flex flex-col sm:flex-row gap-5 transition-all duration-300 hover:-translate-y-0.5">
						{#if post.cover}
							<div class="w-full sm:w-40 h-32 rounded-2xl overflow-hidden flex-shrink-0">
								<img src={post.cover} alt={post.title} loading="lazy" decoding="async" width="600" height="400" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
							</div>
						{:else}
							<div class="w-full sm:w-40 h-32 rounded-2xl flex-shrink-0 flex items-center justify-center" style="background: rgba(172, 222, 38,0.08); border: 1px solid rgba(172, 222, 38,0.15);">
								<span class="text-3xl">✍️</span>
							</div>
						{/if}
						<div class="flex flex-col gap-2 flex-1 min-w-0">
							<div class="flex items-center gap-2 flex-wrap">
								{#each (post.tags ?? []).slice(0, 3) as tag}
									<span class="tag-pill px-2.5 py-0.5 rounded-full text-[10px] font-semibold text-muted">{tag}</span>
								{/each}
								<span class="text-xs text-muted ml-auto">{formatDate(post.date)}</span>
							</div>
							<h2 class="text-base font-bold text-ink leading-snug group-hover:text-accent-2 transition-colors">{post.title}</h2>
							<p class="text-sm text-muted leading-relaxed line-clamp-2">{post.summary}</p>
							<div class="flex items-center gap-1 text-xs font-semibold text-accent-2 mt-auto pt-1">
								Lire l'article
								<ArrowUpRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
							</div>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</div>
</div>

<style>
	.badge-pill {
		background: var(--glass-bg);
		backdrop-filter: blur(12px);
		border: 1px solid var(--glass-border);
		box-shadow: 0 4px 14px rgba(80,110,20,0.09), inset 0 1px 0 rgba(255,255,255,1);
	}
	.post-card {
		background: var(--glass-bg);
		backdrop-filter: blur(16px);
		-webkit-backdrop-filter: blur(16px);
		border: 1px solid var(--glass-border);
		box-shadow: 0 8px 32px rgba(80,110,20,0.08), inset 0 1px 0 rgba(255,255,255,0.9);
	}
	.tag-pill {
		background: var(--glass-bg-md);
		border: 1px solid var(--glass-border-xs);
	}
</style>
