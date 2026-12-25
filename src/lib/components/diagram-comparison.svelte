<script lang="ts">
 import Mermaid from '$lib/components/mermaid.svelte';
 let { before, after }: { before: string; after: string } = $props();
 let showingAfter = $state(true);
</script>
<div class="comparison">
 <div class="switcher" role="group" aria-label="Compare dashboard architectures"><button type="button" aria-pressed={!showingAfter} onclick={() => showingAfter = false}>Before <span>All-or-nothing loading</span></button><button type="button" aria-pressed={showingAfter} onclick={() => showingAfter = true}>After <span>Independent sections</span></button></div>
 {#key showingAfter}<Mermaid diagram={showingAfter ? after : before} title={showingAfter ? 'A failure stays in its section' : 'One failed request affects the whole page'} description={showingAfter ? 'Cached sections render immediately. Uncached sections load independently, with a local error and retry path when a request fails.' : 'The dashboard depends on every request succeeding. One failure can make the whole page unusable and escalate into an incident.'} />{/key}
</div>
<style>
 .comparison{margin:26px 0 32px}.switcher{display:flex;gap:8px}.switcher button{font:11px/1.6 Arial,Helvetica,sans-serif;text-align:left;padding:10px 14px;border:1px solid var(--line);border-radius:3px;color:var(--muted);background:transparent;cursor:pointer;flex:1}.switcher span{display:block;font:9px/1.7 monospace;margin-top:2px}.switcher button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--paper)}.switcher button:focus-visible{outline:2px solid var(--blue);outline-offset:3px}.comparison :global(.diagram-panel){margin:12px 0 0}
</style>
