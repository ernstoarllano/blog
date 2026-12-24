<script lang="ts">
 import { onMount } from 'svelte';
 let { diagram }: { diagram: string } = $props();
 let container: HTMLPreElement;

 onMount(() => {
  let disposed = false;
  let rendering = false;
  let pending = false;
  const library = import('mermaid');

  async function render() {
   pending = true;
   if (rendering) return;
   rendering = true;
   try {
    const mermaid = (await library).default;
    while (pending && !disposed) {
     pending = false;
     const styles = getComputedStyle(document.documentElement);
     const dark = styles.colorScheme === 'dark';
     const color = (name: string) => styles.getPropertyValue(name).trim();
     mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      themeVariables: {
       darkMode: dark,
       background: color('--surface'),
       primaryColor: dark ? '#263c50' : '#dbe8fa',
       primaryTextColor: color('--ink'),
       primaryBorderColor: color('--blue'),
       lineColor: color('--muted'),
       secondaryColor: dark ? '#2c4032' : '#dce9d8',
       tertiaryColor: dark ? '#403c2b' : '#ece6d5'
      }
     });
     const result = await mermaid.render(`diagram-${crypto.randomUUID()}`, diagram);
     if (!disposed) {
      container.innerHTML = result.svg;
      result.bindFunctions?.(container);
     }
    }
   } catch (error) {
    if (!disposed) container.textContent = diagram;
    console.error('Unable to render diagram', error);
   } finally {
    rendering = false;
   }
  }
  const observer = new MutationObserver(() => { void render(); });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  void render();
  return () => { disposed = true; observer.disconnect(); };
 });
</script>

<pre bind:this={container} class="diagram">{diagram}</pre>
<style>
 .diagram{background:var(--surface);border:1px solid var(--line);padding:20px;border-radius:4px;color:var(--ink);font-size:12px;white-space:pre-wrap}
 .diagram :global(svg){display:block;margin:auto;max-width:100%;height:auto}
</style>
