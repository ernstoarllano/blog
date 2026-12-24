<script lang="ts">
 import Article from '$lib/components/article.svelte';
 import type { PageData } from './$types';
 let { data }: { data: PageData } = $props();
 const Content = $derived(data.content);
</script>

{#key data.metadata.title}
 <Article title={data.metadata.title} datetime={data.metadata.datetime} category={data.metadata.category} description={data.metadata.description} readingMinutes={data.readingMinutes} headings={data.headings} related={data.related}>
  <Content />
 </Article>
{/key}
