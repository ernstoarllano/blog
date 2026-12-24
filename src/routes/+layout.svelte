<script lang="ts">
	import './layout.css';
	import SiteHeader from '$lib/components/site-header.svelte';
	import SiteFooter from '$lib/components/site-footer.svelte';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<title>Ernesto Arellano</title>
	<meta name="description" content="Notes on software, systems, and the changing craft of engineering by Ernesto Arellano." />
	<meta name="keywords" content="Ernesto Arellano, portfolio, front-end, architecture, development" />
	<link rel="icon" href={favicon} />
</svelte:head>
<a class="skip-link" href="#main-content">Skip to content</a>
<SiteHeader />
<div id="main-content" tabindex="-1">{@render children()}</div>
<SiteFooter />
