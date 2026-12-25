<script lang="ts">
 import CodeBlock from '$lib/components/code-block.svelte';
 let {
  before, after,
  label = 'Compare integration patterns',
  beforeLabel = 'Repeated logic', afterLabel = 'Shared foundation',
  beforeTitle = 'Separate implementations for each API', afterTitle = 'A shared base, API-specific behavior',
  beforeDescription = 'Each API owns the same connection and proxy setup. A change to that shared behavior has to be repeated.',
  afterDescription = 'Connection state and proxy behavior live in one place. Each API implements its own authentication and response handling.'
 }: {
  before: string; after: string; label?: string;
  beforeLabel?: string; afterLabel?: string;
  beforeTitle?: string; afterTitle?: string;
  beforeDescription?: string; afterDescription?: string;
 } = $props();
 let showingAfter = $state(true);
</script>
<div class="comparison">
 <div class="switcher" role="group" aria-label={label}>
  <button type="button" aria-pressed={!showingAfter} onclick={() => showingAfter = false}>Before <span>{beforeLabel}</span></button>
  <button type="button" aria-pressed={showingAfter} onclick={() => showingAfter = true}>After <span>{afterLabel}</span></button>
 </div>
 <CodeBlock code={showingAfter ? after : before} title={showingAfter ? afterTitle : beforeTitle} />
 <p class="comparison-note">{showingAfter ? afterDescription : beforeDescription}</p>
</div>
<style>
 .comparison{margin:26px 0 32px}.switcher{display:flex;gap:8px}.switcher button{font:11px/1.6 Arial,Helvetica,sans-serif;text-align:left;padding:10px 14px;border:1px solid var(--line);border-radius:3px;color:var(--muted);background:transparent;cursor:pointer;flex:1}.switcher span{display:block;font:9px/1.7 monospace;margin-top:2px}.switcher button[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:var(--paper)}.switcher button:focus-visible{outline:2px solid var(--blue);outline-offset:3px}.comparison :global(.snippet){margin:12px 0 0}.comparison .comparison-note{font-size:12px!important;line-height:1.85!important;color:var(--muted)!important;margin:12px 0 0}
</style>
