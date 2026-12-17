<script lang="ts">
	import { onMount } from 'svelte';

	/* Quatre partenaires, quatre faces : le cube tourne seul, à la souris, au doigt ou depuis la liste. */
	let { title, text }: { title: string; text: string } = $props();
	const partners = [
		{ name: 'ICS Innovations', logo: '/images/partenaires/ics.webp', bg: '#ffffff' },
		{ name: 'Afrilife Insurance', logo: '/images/partenaires/afrilife.webp', bg: '#E8551B' },
		{ name: 'Mahkong', logo: '/images/partenaires/mahkong.webp', bg: '#ffffff' },
		{ name: 'Puol', logo: '/images/partenaires/puol.webp', bg: '#000000' }
	];

	let turn = $state(0); // quarts de tour
	let drag = $state(0); // degrés
	let held = $state(false);
	let startX = 0;
	let idle = true;
	const active = $derived(((Math.round(turn - drag / 90) % 4) + 4) % 4);

	function goTo(i: number) {
		idle = false;
		let d = i - (((turn % 4) + 4) % 4);
		if (d > 2) d -= 4;
		if (d < -2) d += 4;
		turn += d;
	}
	function down(e: PointerEvent) { held = true; idle = false; startX = e.clientX; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }
	function move(e: PointerEvent) { if (held) drag = (e.clientX - startX) * 0.5; }
	function up() { if (!held) return; held = false; turn = Math.round(turn - drag / 90); drag = 0; }

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => idle && !document.hidden && turn++, 2800);
		return () => clearInterval(t);
	});
</script>

<section class="pc" aria-labelledby="partners-title">
	<div class="in">
		<div class="txt">
			<h2 id="partners-title">{title}</h2>
			<p>{text}</p>
			<ul>
				{#each partners as p, i}
					<li><button type="button" class:on={active === i} aria-pressed={active === i} onclick={() => goTo(i)}>
						<span class="plate" style="background:{p.bg}"><img src={p.logo} alt="" loading="lazy" decoding="async" /></span>
						{p.name}
					</button></li>
				{/each}
			</ul>
		</div>
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="scene" onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
			<div class="tiltx">
				<span class="ring r1"></span><span class="ring r2"></span>
				<div class="cube" class:held style="transform: rotateY({-turn * 90 + drag}deg)">
					{#each partners as p, i}
						<div class="face" style="background:{p.bg}; transform: rotateY({i * 90}deg) translateZ(var(--h))">
							<img src={p.logo} alt="Logo {p.name}" loading="eager" draggable="false" />
						</div>
					{/each}
					<div class="face lid" style="transform: rotateX(90deg) translateZ(var(--h))"></div>
					<div class="face shade" style="transform: rotateX(-90deg) translateZ(calc(var(--h) + 3.2rem))"></div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.pc { background: rgb(var(--mist)); color: rgb(var(--ink)); padding: 5rem 0; overflow: hidden; }
	.in { max-width: 80rem; margin: 0 auto; padding: 0 1.25rem; display: grid; gap: 3rem; align-items: center; }
	h2 { font-size: clamp(2.4rem, 5vw, 4.2rem); font-weight: 750; line-height: 1; margin: 0; }
	p { margin: 1rem 0 1.5rem; max-width: 30rem; font-size: 1.05rem; line-height: 1.55; color: rgb(var(--muted)); }
	ul { list-style: none; margin: 0; padding: 0; }
	button {
		display: flex; align-items: center; gap: 1.1rem; width: 100%; text-align: left; padding: 0.6rem 0; cursor: pointer;
		font-family: 'Saira NDS', sans-serif; font-size: 1.5rem; font-weight: 600; line-height: 1.15;
		color: rgb(var(--ink) / 0.75); border-bottom: 2px solid rgb(var(--ink) / 0.18);
		transition: color 0.3s, border-color 0.3s, padding 0.4s cubic-bezier(0.22, 1, 0.36, 1);
	}
	button:hover { color: rgb(var(--ink)); }
	button.on { color: rgb(var(--ink)); border-color: rgb(var(--ink)); padding-left: 0.8rem; }
	.plate { position: relative; flex: none; width: 7rem; height: 3.6rem; border-radius: var(--r); overflow: hidden; }
	.plate img { position: absolute; inset: 12%; width: 76%; height: 76%; object-fit: contain; }
	.scene { --s: min(15.5rem, 58vw); --h: calc(var(--s) / 2); height: calc(var(--s) * 1.55); perspective: 1100px; display: grid; place-items: center; cursor: grab; touch-action: pan-y; user-select: none; }
	.scene:active { cursor: grabbing; }
	.ring { position: absolute; left: 50%; top: 50%; width: calc(var(--s) * 1.75); height: calc(var(--s) * 1.75); margin: calc(var(--s) * -0.875); border-radius: 50%; border: 2px solid rgb(var(--lime) / 0.22); border-top-color: rgb(var(--lime)); box-shadow: 0 0 26px rgb(var(--lime) / 0.25); pointer-events: none; }
	.r1 { animation: orbit1 9s linear infinite; }
	.r2 { animation: orbit2 14s linear infinite; border-top-color: #fff; }
	@keyframes orbit1 { from { transform: rotateX(82deg) rotateZ(0); } to { transform: rotateX(82deg) rotateZ(360deg); } }
	@keyframes orbit2 { from { transform: rotateY(24deg) rotateX(70deg) rotateZ(360deg); } to { transform: rotateY(24deg) rotateX(70deg) rotateZ(0); } }
	.tiltx { position: relative; transform: rotateX(-18deg); transform-style: preserve-3d; animation: hover3d 6s ease-in-out infinite alternate; }
	.cube { position: relative; width: var(--s); height: var(--s); transform-style: preserve-3d; transition: transform 1.1s cubic-bezier(0.3, 1.2, 0.4, 1); }
	.cube.held { transition: none; }
	.face { position: absolute; inset: 0; border-radius: var(--r); box-shadow: inset 0 0 0 1px rgb(16 19 12 / 0.14); -webkit-backface-visibility: hidden; backface-visibility: hidden; }
	.face img { position: absolute; left: 9%; top: 9%; width: 82%; height: 82%; object-fit: contain; pointer-events: none; }
	.lid { background: rgb(var(--lime)); box-shadow: 0 0 60px rgb(var(--lime) / 0.5); }
	.shade { background: rgb(var(--lime) / 0.3); filter: blur(22px); box-shadow: none; backface-visibility: visible; }
	@keyframes hover3d { from { transform: rotateX(-22deg) rotateY(-24deg) translateY(6px); } to { transform: rotateX(-14deg) rotateY(18deg) translateY(-10px); } }
	@media (min-width: 900px) {
		.pc { padding: 7rem 0; }
		.in { grid-template-columns: 1fr 1fr; padding: 0 2rem; }
		.scene { --s: 20rem; }
	}
</style>
