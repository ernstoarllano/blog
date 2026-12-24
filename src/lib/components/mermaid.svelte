<script lang="ts">
	import { onMount } from 'svelte';

	let { diagram }: { diagram: string; } = $props();
	let container: HTMLPreElement;

	onMount(async () => {
		const mermaid = (await import('mermaid')).default;
		mermaid.initialize({
			startOnLoad: false,
			theme: 'base',
			themeVariables: {
				darkMode: false,
				background: '#eeeee7',
				primaryColor: '#dbe8fa',
				primaryTextColor: '#222b29',
				primaryBorderColor: '#1e40af',
				lineColor: '#6b7280',
				secondaryColor: '#dce9d8',
				tertiaryColor: '#ece6d5',
			}
		});

		if (container) {
			await mermaid.run({ nodes: [container] });
		}
	});
</script>

<pre bind:this={container} class='diagram'>{diagram}</pre>

<style>
 .diagram{background:#eeeee7;border:1px solid var(--line);padding:20px;border-radius:4px;color:var(--ink);font-size:12px;white-space:pre-wrap}
 .diagram :global(svg){display:block;margin:auto;max-width:100%;height:auto}
</style>
