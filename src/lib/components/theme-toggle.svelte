<script lang="ts">
 import { onMount } from 'svelte';
 let dark = $state(false);
 let preference: string | null = null;

 function apply(value: boolean) {
  dark = value;
  document.documentElement.dataset.theme = value ? 'dark' : 'light';
 }
 function toggle() {
  preference = dark ? 'light' : 'dark';
  apply(!dark);
  try { localStorage.setItem('theme', preference); } catch { /* Keep the choice for this visit. */ }
 }
 onMount(() => {
  const media = matchMedia('(prefers-color-scheme: dark)');
  try { preference = localStorage.getItem('theme'); } catch { /* System preference remains available. */ }
  if (preference !== 'light' && preference !== 'dark') preference = null;
  apply(preference ? preference === 'dark' : media.matches);
  const updateSystem = () => { if (!preference) apply(media.matches); };
  const updateStorage = (event: StorageEvent) => {
   if (event.key !== 'theme' && event.key !== null) return;
   preference = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
   apply(preference ? preference === 'dark' : media.matches);
  };
  media.addEventListener('change', updateSystem);
  window.addEventListener('storage', updateStorage);
  return () => {
   media.removeEventListener('change', updateSystem);
   window.removeEventListener('storage', updateStorage);
  };
 });
</script>
<button type="button" onclick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
 <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  {#if dark}<circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
  {:else}<path d="M20.5 13a8.5 8.5 0 0 1-9.5-9.5A8.5 8.5 0 1 0 20.5 13Z" />{/if}
 </svg>
</button>
<style>
 button{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border:1px solid var(--line);border-radius:50%;color:var(--ink);background:transparent;cursor:pointer}
 button:hover{color:var(--blue);background:var(--surface)}button:focus-visible{outline:2px solid var(--blue);outline-offset:4px}
 @media print{button{display:none}}
</style>
