<script lang="ts">
	import { Moon, Sun, Menu, X } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { isEn, alternatesFor } from '$lib/i18n';
	import { finder } from '$lib/data/finder';

	let isDark = $state(false);
	let menuOpen = $state(false);
	let scrolled = $state(false);

	onMount(() => {
		isDark = document.documentElement.getAttribute('data-theme') === 'dark';
		const w = window as Window & { ndsReady?: boolean; ndsMenu?: boolean };
		w.ndsReady = true;
		if (w.ndsMenu) menuOpen = true; // touché avant la fin du chargement
		document.querySelector<HTMLElement>('[data-menu]')?.style.removeProperty('opacity');

		const onScroll = () => { scrolled = window.scrollY > 20; };
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function toggleTheme() {
		isDark = !isDark;
		if (isDark) {
			document.documentElement.setAttribute('data-theme', 'dark');
		} else {
			document.documentElement.removeAttribute('data-theme');
		}
	}

	const en = $derived(isEn(page.url.pathname));
	const links = $derived(
		en
			? [
					{ href: '/en', label: 'Home' },
					{ href: '/en/services', label: 'Services' },
					{ href: '/en/projects', label: 'Work' },
					{ href: '/en/vendia', label: 'Vendia' },
					{ href: '/en/velume', label: 'Vélume' },
					{ href: '/en/studconnect', label: 'StudConnect' },
					{ href: '/en/blog', label: 'Blog' },
					{ href: '/en/about', label: 'About' },
					{ href: '/en/contact', label: 'Contact' }
				]
			: [
					{ href: '/', label: 'Accueil' },
					{ href: '/services', label: 'Services' },
					{ href: '/projects', label: 'Réalisations' },
					{ href: '/studconnect', label: 'StudConnect' },
					{ href: '/blog', label: 'Blog' },
					{ href: '/about', label: 'À Propos' },
					{ href: '/contact', label: 'Contact' }
				]
	);
	// Lien vers la même page dans l'autre langue (ou l'accueil de l'autre langue)
	const langHref = $derived.by(() => {
		const a = alternatesFor(page.url.pathname);
		return en ? (a ? a.fr : '/') : a ? a.en : '/en';
	});
	const contactHref = $derived(en ? '/en/contact' : '/contact');
	const cta = $derived(en ? 'Start a project' : 'Démarrer un projet');

	const waLink = $derived(`https://wa.me/33659173774?text=${encodeURIComponent(en ? 'Hello, I would like to know more about your digital services' : 'Salut , Je souhaite en savoir plus sur vos services digitaux')}`);
</script>

<nav
	class="fixed left-0 w-full z-50 transition-all duration-300 nav-bar"
	class:scrolled
>
	<div class="max-w-[84rem] mx-auto px-6 lg:px-8 h-[68px] flex items-center justify-between">

		<!-- Logo -->
		<a href={en ? '/en' : '/'} class="flex items-center gap-2.5">
			<div class="logo-ring w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
				<img src="/images/logo-mark.webp" alt="" fetchpriority="high" class="w-full h-full object-cover" width="80" height="80" />
			</div>
			<div class="flex flex-col leading-none" style="font-family: 'Sora', sans-serif;">
			<span class="text-[16px] font-bold">Norbert</span>
				<span class="text-[13px] font-medium">Digital Service</span>
			</div>
		</a>

		<!-- Desktop links -->
		<div class="hidden xl:flex items-center gap-5">
			{#each links as link}
				{#if link.href.endsWith('/services')}
					<div class="drop">
						<a href={link.href} class="text-[14px] font-medium whitespace-nowrap nav-link" aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a>
						<div class="menu">
							{#each finder[en ? 'en' : 'fr'].slice(0, 3) as g (g.id)}
								<div>
									<p>{g.goal}</p>
									{#each g.items as it (it.href)}<a href={it.href}>{it.name}</a>{/each}
								</div>
							{/each}
						</div>
					</div>
				{:else}
					<a href={link.href} class="text-[14px] font-medium whitespace-nowrap nav-link" aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a>
				{/if}
			{/each}

			

			<!-- WhatsApp -->
			<a
				href={waLink}
				target="_blank"
				rel="noopener"
				aria-label="WhatsApp"
				class="wa-btn flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-all"
			>
				<svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
					<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
				</svg>
				<span class="hidden lg:inline">+33 6 59 17 37 74</span>
			</a>

			<button
				onclick={toggleTheme}
				class="p-1.5 rounded-lg transition-colors "
				aria-label={en ? 'Toggle theme' : 'Basculer le thème'}
			>
				{#if isDark}
					<Sun class="w-4 h-4" />
				{:else}
					<Moon class="w-4 h-4" />
				{/if}
			</button>

			<a
				href={langHref}
				hreflang={en ? 'fr' : 'en'}
				class="lang-switch"
				aria-label={en ? 'Version française' : 'English version'}
			>{en ? 'FR' : 'EN'}</a>

			<a
				href={contactHref}
				class="b nav-cta"
			>
				{cta}
			</a>
		</div>

		<!-- Mobile burger -->
		<button data-menu class="xl:hidden p-2 transition-colors" onclick={() => (menuOpen = !menuOpen)} aria-label={menuOpen ? (en ? "Close menu" : "Fermer le menu") : (en ? "Open menu" : "Ouvrir le menu")}>
			{#if menuOpen}<X class="w-6 h-6" />{:else}<Menu class="w-6 h-6" />{/if}
		</button>
	</div>

	<!-- Mobile menu -->
	{#if menuOpen}
		<div
			class="xl:hidden absolute left-0 w-full flex flex-col gap-1 p-4 mobile-menu"
			
		>
			{#each links as link}
				<a
					href={link.href}
					onclick={() => (menuOpen = false)}
					class="m-link"
				>{link.label}</a>
			{/each}
			<div class="h-px my-2" style="background: var(--glass-border);"></div>
			<!-- WhatsApp mobile -->
			<a
				href={waLink}
				target="_blank"
				rel="noopener"
				onclick={() => (menuOpen = false)}
				class="wa-btn flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-[14px] font-semibold"
			>
				<svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
					<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
				</svg>
				+33 6 59 17 37 74
			</a>
			<div class="flex items-center justify-between px-4 py-1">
				<button onclick={toggleTheme} class="flex items-center gap-2 text-[14px] text-[#c9cdc4] hover:text-white transition-colors">
					{#if isDark}<Sun class="w-4 h-4" /> {en ? 'Light mode' : 'Mode clair'}{:else}<Moon class="w-4 h-4" /> {en ? 'Dark mode' : 'Mode sombre'}{/if}
				</button>
				<a href={langHref} hreflang={en ? 'fr' : 'en'} class="lang-switch" onclick={() => (menuOpen = false)}>{en ? 'Français' : 'English'}</a>
			</div>
			<a
				href={contactHref}
				onclick={() => (menuOpen = false)}
				class="b lime mt-2"
			>{cta}</a>
		</div>
	{/if}
	<span class="scan-line" aria-hidden="true"></span>
</nav>

<style>
	.nav-bar { top: 36px; color: #f2f5ec; background: rgb(var(--night)); border-bottom: 1px solid rgb(242 245 236 / 0.14); }
	.scrolled, .nav-bar:has(.mobile-menu) { background: rgb(var(--night)); }
	.nav-link { font-size: 0.95rem; font-weight: 550; padding: 0.35rem 0; position: relative; }
	.nav-link::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: rgb(var(--lime)); transform: scaleX(0); transform-origin: left; transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1); }
	.nav-link:hover::after, .nav-link[aria-current]::after { transform: scaleX(1); }
	.drop { position: relative; }
	.menu {
		position: absolute; top: 100%; left: -1.5rem; display: grid; grid-template-columns: repeat(3, 14rem); gap: 1.5rem; padding: 1.5rem;
		background: rgb(var(--night)); border: 1px solid rgb(242 245 236 / 0.2); border-radius: 22px; box-shadow: 0 30px 60px rgb(0 0 0 / 0.5);
		opacity: 0; visibility: hidden; transform: translateY(-10px); transform-origin: 50% 0; transition: opacity 0.2s, transform 0.35s cubic-bezier(0.2, 0.9, 0.25, 1), visibility 0s 0.2s;
	}
	.drop::after { content: ''; position: absolute; top: 100%; left: 0; right: 0; height: 0.6rem; }
	.drop .menu { margin-top: 0.55rem; }
	.drop:hover .menu, .drop:focus-within .menu { opacity: 1; visibility: visible; transform: none; transition-delay: 0s; }
	.menu p { margin: 0 0 0.6rem; font-family: 'Sora', sans-serif; font-size: 1rem; font-weight: 650; line-height: 1.25; color: rgb(var(--lime)); }
	.menu a { display: block; padding: 0.4rem 0; font-size: 0.97rem; font-weight: 550; line-height: 1.3; }
	.menu a:hover { text-decoration: underline; text-underline-offset: 4px; }
	.nav-cta { padding: 0.55rem 1rem; font-size: 0.95rem; box-shadow: none; white-space: nowrap; }
	.nav-cta:hover { box-shadow: none; }
	.mobile-menu { top: 68px; background: rgb(var(--night)); box-shadow: 0 1px 0 rgb(242 245 236 / 0.2); max-height: calc(100dvh - 104px); overflow-y: auto; transform-origin: top; animation: fold 0.45s cubic-bezier(0.2, 0.9, 0.25, 1); }
	@keyframes fold { from { transform: translateY(-14px); opacity: 0; } }
	.m-link { font-family: 'Sora', sans-serif; font-size: 1.25rem; font-weight: 600; line-height: 1.2; padding: 0.6rem 1rem; }
	.lang-switch { display: inline-flex; align-items: center; justify-content: center; min-width: 2.4rem; height: 2.1rem; padding: 0 0.6rem; border-radius: 999px; font-size: 0.85rem; font-weight: 650; box-shadow: inset 0 0 0 2px currentColor; }
	.logo-ring { border-radius: 10px; }
	.wa-btn { font-weight: 600; }
	.wa-btn:hover { text-decoration: underline; text-underline-offset: 4px; }
</style>
