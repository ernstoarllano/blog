<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
 import Topography from '$lib/components/topography.svelte';

 interface PostMetadata { title: string; date: string; category: string; description: string }
 const modules = import.meta.glob<PostMetadata>('./*.svx', { eager: true, import: 'metadata' });
 const posts = Object.entries(modules)
  .map(([path, metadata]) => ({ ...metadata, slug: path.replace('./', '').replace('.svx', '') }))
  .sort((a, b) => b.date.localeCompare(a.date));
 const topics = ['All', 'AI & workflows', 'Architecture', 'Developer experience'];
 let selected = $state('All');
 const filtered = $derived(posts.filter(post => selected === 'All' || post.category === selected));
 const years = $derived([...new Set(filtered.map(post => post.date.slice(0, 4)))]);
 const featured = posts[0];
 function dateLabel(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
 }
</script>

<svelte:head>
 <title>Writing — Ernesto Arellano</title>
 <meta name="description" content="Field notes on full-stack engineering, application architecture, developer experience, and AI-native workflows by Ernesto Arellano." />
</svelte:head>

<main class="writing-page">
 <header class="page-intro">
  <span class="eyebrow">NOTES FROM THE WORK /</span>
  <h1>Writing<span>.</span></h1>
  <div class="intro-bottom"><p>Field notes on building better software.<br /><span>Systems, shared foundations, and the way we work.</span></p><span class="archive-range">2023 — {posts[0]?.date.slice(0,4)}</span></div>
 </header>

 {#if featured}
  <a class="featured" href="/blog/{featured.slug}" aria-labelledby="featured-title">
   <div class="featured-copy">
    <span class="eyebrow">THE LATEST / {featured.category.toUpperCase()}</span>
    <h2 id="featured-title">{featured.title}</h2>
    <p>{featured.description}</p>
    <div class="featured-bottom"><time datetime={featured.date}>{new Date(`${featured.date}T12:00:00Z`).toLocaleDateString('en-US', {month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})}</time><span>Read the essay <Arrow /></span></div>
   </div>
   <div class="featured-terrain" aria-hidden="true"><Topography /><span>IDEAS IN PROGRESS /</span></div>
  </a>
 {/if}

 <section class="archive" aria-labelledby="archive-title">
  <div class="archive-heading"><h2 id="archive-title">Explore the essays</h2><span class="count" role="status" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length === 1 ? 'essay' : 'essays'}</span></div>
  <div class="filters" role="group" aria-label="Filter essays by topic">
   {#each topics as topic}<button type="button" aria-pressed={selected === topic} onclick={() => selected = topic}>{topic}</button>{/each}
  </div>
  <div class="year-groups">
   {#each years as year}
    <section class="year-group" aria-labelledby="year-{year}">
     <h3 id="year-{year}">{year}<span aria-hidden="true"> /</span></h3>
     <div class="posts">
      {#each filtered.filter(post => post.date.startsWith(year)) as post}
       <a class="post" href="/blog/{post.slug}">
        <div class="post-meta"><time datetime={post.date}>{dateLabel(post.date)}</time><span>{post.category}</span></div>
        <div class="post-body"><div><h4>{post.title}</h4><p>{post.description}</p></div><span class="post-arrow"><Arrow /></span></div>
       </a>
      {/each}
     </div>
    </section>
   {/each}
  </div>
 </section>
 <aside class="closing"><p>Written from experience. Always open to a better approach.</p><a href="/about">Meet the person behind the writing <Arrow /></a></aside>
</main>

<style>
 .writing-page{max-width:1100px;margin:auto;padding:35px 56px 64px;color:var(--ink)}
 .eyebrow,.archive-range,.count{font:10px/1.6 monospace;letter-spacing:1px;color:var(--muted)}
 .eyebrow{color:var(--blue)}
 h1{font-size:clamp(44px,6vw,72px);font-weight:600;line-height:1.08;letter-spacing:-3px;margin:20px 0 26px}h1>span{color:var(--blue)}
 .intro-bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:38px}.intro-bottom p{font-size:20px;line-height:1.6;letter-spacing:-.4px;margin:0}.intro-bottom p>span{color:var(--muted)}.archive-range{white-space:nowrap;font-size:9px;padding-bottom:6px}
 a{color:inherit;text-decoration:none}
 .featured{display:grid;grid-template-columns:1.8fr 1fr;border:1px solid var(--line);background:var(--surface)}
 .featured-copy{padding:30px 32px;min-width:0}.featured .eyebrow{font-size:9px;letter-spacing:.8px}
 .featured h2{font-size:clamp(26px,3vw,34px);font-weight:500;line-height:1.15;letter-spacing:-1px;margin:20px 0 16px;max-width:480px}
 .featured p{font-size:13px;line-height:1.85;color:var(--body-text);margin:0;max-width:450px}.featured-bottom{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:28px;font-size:11px}.featured time{font:9px/1.8 monospace;color:var(--muted)}.featured-bottom>span{color:var(--blue);font-weight:600}
 .featured-terrain{position:relative;overflow:hidden;background:var(--hero-blue);min-height:250px}.featured-terrain>span{position:absolute;bottom:24px;left:24px;color:white;font:9px monospace;letter-spacing:1px}
 .featured:hover h2,.post:hover h4,.closing a:hover{color:var(--blue)}
 .archive{margin-top:55px}.archive-heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}.archive-heading h2{font-size:18px;letter-spacing:-.4px;font-weight:500;margin:0}.count{font-size:9px}
 .filters{display:flex;flex-wrap:wrap;gap:8px;padding-bottom:26px;border-bottom:1px solid var(--line)}
 .filters button{font:11px/1.4 Arial,Helvetica,sans-serif;padding:11px 15px;min-height:40px;border:1px solid var(--line);border-radius:3px;background:transparent;color:var(--muted);cursor:pointer}.filters button[aria-pressed="true"]{background:var(--ink);color:var(--paper);border-color:var(--ink)}.filters button:hover:not([aria-pressed="true"]){color:var(--blue);background:var(--surface)}.filters button:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
 .year-group{display:grid;grid-template-columns:1fr 3fr;gap:32px;padding-top:30px}.year-group>h3{font:12px/1.6 monospace;margin:3px 0;color:var(--ink)}.year-group>h3>span{color:var(--muted)}.posts{min-width:0}
 .post{display:block;padding:24px 0;border-bottom:1px solid var(--line)}.post:first-child{padding-top:0}.post-meta{display:flex;gap:18px;align-items:center;font:9px/1.7 monospace;color:var(--muted);margin-bottom:10px}.post-meta>span{color:var(--blue)}.post-meta>time{min-width:46px}.post-body{display:flex;justify-content:space-between;align-items:center;gap:22px}.post h4{font-size:21px;line-height:1.35;letter-spacing:-.5px;font-weight:500;margin:0}.post p{font-size:12px;line-height:1.9;color:var(--muted);margin:9px 0 0;max-width:560px}.post-arrow{font-size:22px;color:var(--muted);flex-shrink:0;transition:transform .15s}.post:hover .post-arrow{color:var(--blue);transform:translate(3px,-3px)}
 .closing{border-top:1px solid var(--line);margin-top:44px;padding-top:25px;display:flex;justify-content:space-between;gap:20px}.closing p{font-size:11px;line-height:1.8;color:var(--muted);margin:0}.closing a{font-size:11px;font-weight:600;line-height:1.8}
 @media(min-width:1400px){.writing-page{max-width:1160px}}
 @media(max-width:700px){.writing-page{padding:22px 24px 50px}h1{letter-spacing:-2px}.intro-bottom p{font-size:17px}.archive-range{display:none}.featured{grid-template-columns:1fr}.featured-copy{padding:24px}.featured-terrain{min-height:110px;grid-row:1}.featured-terrain>span{left:20px;bottom:18px;font-size:8px}.featured-bottom{flex-wrap:wrap;gap:12px}.archive{margin-top:36px}.filters{gap:7px}.filters button{padding:10px 12px;font-size:10px}.year-group{grid-template-columns:1fr;gap:20px;padding-top:26px}.post h4{font-size:20px}.post-body{gap:16px}.closing{flex-direction:column;gap:10px}}
 @media(prefers-reduced-motion:reduce){.post-arrow{transition:none}}
</style>
