<script lang="ts">
 import { onMount, type Snippet } from 'svelte';
 import Arrow from '$lib/components/arrow.svelte';

 interface Heading { title: string; id: string }
 interface Related { title: string; slug: string; category: string; description: string }
 interface Article {
  title: string;
  datetime: string;
  category: string;
  description: string;
  readingMinutes: number;
  headings: Heading[];
  related: Related[];
  children: Snippet;
 }
 let { title, datetime, category, description, readingMinutes, headings, related, children }: Article = $props();
 let copy: HTMLDivElement;
 let progress = $state(0);
 let active = $state('');
 const formattedDate = $derived(new Date(`${datetime}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }));

 onMount(() => {
  const elements = [...copy.querySelectorAll('h2')];
  elements.forEach((element, index) => { if (headings[index]) element.id = headings[index].id; });
  let frame = 0;
  const update = () => {
   frame = 0;
   const bounds = copy.getBoundingClientRect();
   progress = Math.min(1, Math.max(0, (160 - bounds.top) / Math.max(1, bounds.height - innerHeight + 160)));
   let current = headings[0]?.id ?? '';
   for (const element of elements) { if (element.getBoundingClientRect().top <= 165) current = element.id; }
   active = current;
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  const resize = new ResizeObserver(schedule);
  resize.observe(copy);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
  // Headings receive stable IDs after hydration; honor incoming section links too.
  const target = elements.find(element => `#${element.id}` === location.hash);
  target?.scrollIntoView();
  return () => {
   cancelAnimationFrame(frame);
   resize.disconnect();
   window.removeEventListener('scroll', schedule);
   window.removeEventListener('resize', schedule);
  };
 });
</script>

<svelte:head>
 <title>{title} — Ernesto Arellano</title>
 <meta name="description" content={description} />
 <meta property="og:title" content={title} />
 <meta property="og:description" content={description} />
 <meta property="og:type" content="article" />
 <meta property="article:published_time" content={datetime} />
</svelte:head>

<div class="reading-progress" aria-hidden="true" style:transform="scaleX({progress})"></div>
<main class="article-page">
 <article>
  <header class="article-heading">
   <a class="back" href="/blog"><Arrow direction="left" /> All writing</a>
   <div class="category">{category.toUpperCase()} /</div>
   <h1>{title}</h1>
   <p class="standfirst">{description}</p>
   <div class="byline"><a href="/about">Ernesto Arellano</a><span aria-hidden="true">/</span><time datetime={datetime}>{formattedDate}</time><span aria-hidden="true">/</span><span>{readingMinutes} min read</span></div>
  </header>
  <div class="article-layout">
   <aside class="reading-rail">
    {#if headings.length}
     <nav aria-label="In this essay"><span class="eyebrow">IN THIS ESSAY /</span><ol>{#each headings as heading}<li><a href="#{heading.id}" aria-current={active === heading.id ? 'location' : undefined}>{heading.title}</a></li>{/each}</ol></nav>
    {/if}
    <a class="rail-back" href="/blog"><Arrow direction="left" /> Back to writing</a>
   </aside>
   <div>
    <div class="reading article-copy" bind:this={copy}>{@render children()}</div>
    <footer class="author-note"><span class="eyebrow">WRITTEN BY /</span><a class="author-name" href="/about">Ernesto Arellano <Arrow /></a><p>Full-stack engineer, building with AI and writing about the decisions behind the work.</p></footer>
   </div>
  </div>
 </article>
 <section class="related" aria-labelledby="related-heading"><div class="related-heading"><h2 id="related-heading">Keep exploring</h2><a href="/blog">All essays <Arrow /></a></div><div class="related-grid">{#each related as post}<a class="related-post" href="/blog/{post.slug}"><span class="eyebrow">{post.category}</span><h3>{post.title}</h3><p>{post.description}</p><span class="related-arrow"><Arrow /></span></a>{/each}</div></section>
</main>

<style>
 .reading-progress{position:fixed;inset:0 0 auto;height:3px;background:var(--blue);transform-origin:left;z-index:20;pointer-events:none}
 .article-page{max-width:1100px;margin:auto;padding:30px 56px 64px;color:var(--ink)}a{color:inherit;text-decoration:none}
 .back{font:10px/1.6 monospace;letter-spacing:.4px;color:var(--muted)}.back:hover,.byline a:hover,.related-heading a:hover{color:var(--blue)}
 .article-heading{padding-bottom:35px;margin-bottom:40px;border-bottom:1px solid var(--line)}
 .category,.eyebrow{font:9px/1.7 monospace;letter-spacing:1px;color:var(--muted)}.category{margin-top:38px;color:var(--blue)}
 h1{font-size:clamp(36px,5vw,60px);font-weight:600;line-height:1.09;letter-spacing:-2px;max-width:900px;margin:18px 0 23px}
 .standfirst{font-size:18px;line-height:1.7;color:var(--body-text);max-width:720px;margin:0 0 27px}
 .byline{display:flex;align-items:center;gap:13px;flex-wrap:wrap;font:10px/1.8 monospace;color:var(--muted)}.byline>a{color:var(--ink)}
 .article-layout{display:grid;grid-template-columns:210px minmax(0,1fr);gap:48px;align-items:start}
 .article-layout>div{min-width:0}.reading-rail{position:sticky;top:30px}.reading-rail ol{list-style:none;margin:17px 0 0;padding:0;border-left:1px solid var(--line)}.reading-rail li+li{margin-top:5px}.reading-rail li>a{display:block;font-size:11px;line-height:1.65;color:var(--muted);padding:7px 0 7px 14px;margin-left:-1px;border-left:2px solid transparent}.reading-rail li>a[aria-current]{border-left-color:var(--blue);color:var(--blue)}.reading-rail li>a:hover{color:var(--blue)}.rail-back{display:inline-block;margin-top:30px;font-size:10px;color:var(--muted)}
 .article-copy{padding:0;max-width:none}.article-copy :global(h2){scroll-margin-top:80px}.article-copy :global(h2:first-child){margin-top:0}.article-copy :global(p){font-size:16px;line-height:1.95}
 .author-note{border-top:1px solid var(--line);margin-top:38px;padding:25px 0 0}.author-name{display:block;font-size:17px;letter-spacing:-.4px;margin-top:9px}.author-name:hover{color:var(--blue)}.author-note p{font-size:12px;line-height:1.9;color:var(--muted);max-width:430px;margin:10px 0 0}
 .related{border-top:1px solid var(--line);margin-top:54px;padding-top:28px}.related-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-bottom:24px}.related-heading h2{font-size:18px;font-weight:500;letter-spacing:-.4px;margin:0}.related-heading>a{font-size:11px}.related-grid{display:grid;grid-template-columns:1fr 1fr;gap:30px}.related-post{position:relative;border:1px solid var(--line);padding:24px 28px 48px;background:var(--surface)}.related-post>.eyebrow{color:var(--blue);letter-spacing:.4px}.related-post h3{font-size:21px;font-weight:500;line-height:1.35;letter-spacing:-.5px;margin:14px 0 10px}.related-post p{font-size:12px;line-height:1.9;color:var(--muted);margin:0}.related-arrow{position:absolute;right:24px;bottom:18px;font-size:20px;color:var(--muted)}.related-post:hover h3,.related-post:hover .related-arrow{color:var(--blue)}
 @media(min-width:1400px){.article-page{max-width:1160px}.article-layout{grid-template-columns:230px minmax(0,1fr);gap:60px}}
 @media(max-width:900px){.article-layout{grid-template-columns:170px minmax(0,1fr);gap:28px}}
 @media(max-width:700px){.article-page{padding:22px 24px 50px}.category{margin-top:28px}h1{font-size:36px;letter-spacing:-1.2px}.standfirst{font-size:16px}.byline{gap:9px;font-size:9px}.article-heading{padding-bottom:28px;margin-bottom:25px}.article-layout{grid-template-columns:1fr;gap:28px}.reading-rail{position:static}.reading-rail ol{display:flex;flex-wrap:wrap;gap:8px 18px;border:0;margin-top:12px}.reading-rail li+li{margin:0}.reading-rail li>a{font-size:10px;border:0;padding:0;margin:0}.rail-back{display:none}.article-copy :global(p){font-size:15px}.related-grid{grid-template-columns:1fr;gap:16px}.related-post{padding:22px 24px 46px}.related{margin-top:40px}}
</style>
