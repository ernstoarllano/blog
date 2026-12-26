<script lang="ts">
 import { onMount } from 'svelte';
 import { createTerrain, terrainPath } from '$lib/terrain';

 let reducedMotion = $state(true);
 let inView = $state(true);
 let hidden = $state(false);
 let svg: SVGSVGElement;
 let elapsed = 0;

 const terrain = createTerrain();
 const contours = terrain.map(points => terrainPath(points));

 onMount(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const updateMotion = () => reducedMotion = media.matches;
  const updateVisibility = () => hidden = document.hidden;
  updateMotion();
  updateVisibility();
  media.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', updateVisibility);
  const observer = new IntersectionObserver(([entry]) => inView = entry.isIntersecting);
  observer.observe(svg);
  return () => {
   observer.disconnect();
   media.removeEventListener('change', updateMotion);
   document.removeEventListener('visibilitychange', updateVisibility);
  };
 });

 $effect(() => {
  if (reducedMotion || !inView || hidden) return;
  const paths = svg.querySelectorAll('path');
  let frame = 0;
  let previous = 0;
  const animate = (now: number) => {
   if (!previous) previous = now;
   if (now - previous >= 1000 / 24) {
    elapsed += Math.min((now - previous) / 1000, .08);
    previous = now;
    paths.forEach((path, ring) => path.setAttribute('d', terrainPath(terrain[ring], elapsed)));
   }
   frame = requestAnimationFrame(animate);
  };
  frame = requestAnimationFrame(animate);
  return () => cancelAnimationFrame(frame);
 });
</script>

<svg bind:this={svg} viewBox="0 0 1000 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <linearGradient id="terrain-ink" x1="0" y1="1" x2="1" y2="0">
   <stop offset="0%" stop-color="#7295e8" />
   <stop offset="48%" stop-color="#74cfff" />
   <stop offset="78%" stop-color="#9bf3db" />
   <stop offset="100%" stop-color="#dcf4ed" />
  </linearGradient>
 </defs>
 {#each contours as contour, i}<path d={contour} class:major={i % 5 === 0} />{/each}
</svg>


<style>
 svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mask-image:linear-gradient(90deg,#0002,black 60%)}
 path{fill:none;stroke:url(#terrain-ink);stroke-width:.75;stroke-linecap:round;stroke-linejoin:round;opacity:.7}
 .major{opacity:1;stroke-width:1.15}
</style>
