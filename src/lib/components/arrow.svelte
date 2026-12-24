<script lang="ts">
 let { direction = 'up-right' }: { direction?: 'up-right' | 'down-left' | 'left' } = $props();
</script>
<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
 {#if direction === 'left'}<path d="M19 12H5m7-7-7 7 7 7" />
 {:else if direction === 'down-left'}<path d="M18 6 6 18M6 6v12h12" />
 {:else}<path d="M6 18 18 6M6 6h12v12" />{/if}
</svg>
<style>.arrow{display:inline-block;width:1em;height:1em;vertical-align:-.12em;flex-shrink:0}</style>
