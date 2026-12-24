<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
    import type { Snippet } from 'svelte';

    interface Article {
        title: string;
        datetime: string;
        children: Snippet;
    }

	let { title, datetime, children }: Article = $props();

	const formattedDate = $derived(
		(() => {
			const [year, month, day] = datetime.split('-').map(Number);
			return new Date(year, month - 1, day).toLocaleDateString('en-US', {
				year: 'numeric',
				month: 'long',
				day: 'numeric'
			});
		})()
	);
</script>

<svelte:head>
 <title>{title} — Ernesto Arellano</title>
 <meta property="og:title" content={title} />
 <meta property="og:type" content="article" />
 <meta property="article:published_time" content={datetime} />
</svelte:head>
<main class="reading">
 <article>
  <header class="article-heading">
   <a class="back" href="/blog"><Arrow direction="left" /> All writing</a>
   <h1>{title}</h1>
   <div class="byline"><span>Ernesto Arellano</span><span aria-hidden="true">/</span><time datetime={datetime}>{formattedDate}</time></div>
  </header>
  {@render children()}
  <footer class="article-end"><span>Thanks for reading.</span><a href="/blog">More essays <Arrow /></a></footer>
 </article>
</main>
<style>
 .article-heading{padding-bottom:32px;margin-bottom:32px;border-bottom:1px solid var(--line)}
 .article-heading .back{font:10px monospace;letter-spacing:.5px;text-decoration:none}
 .byline{display:flex;align-items:center;gap:12px;flex-wrap:wrap;font:11px/1.8 monospace;color:var(--muted)}
 .article-end{display:flex;justify-content:space-between;gap:20px;border-top:1px solid var(--line);padding-top:24px;margin-top:48px;font-size:12px;color:var(--muted)}
</style>
