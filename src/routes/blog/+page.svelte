<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
 const modules = import.meta.glob<{ metadata: { title: string; date: string } }>('./*.svx', { eager: true });
 const posts = Object.entries(modules).map(([path, post]) => ({ ...post.metadata, slug: path.replace('./', '').replace('.svx', '') })).sort((a, b) => b.date.localeCompare(a.date));
</script>
<svelte:head><title>Writing — Ernesto Arellano</title></svelte:head>
<main class="archive"><span class="archive-label">NOTES FROM THE WORK /</span><h1>Writing<span>.</span></h1><p>Notes on systems, shared foundations, and the changing craft of software.</p><div class="posts">{#each posts as post}<a href="/blog/{post.slug}"><time datetime={post.date}>{post.date.slice(0, 4)}</time><h2>{post.title}</h2><span aria-hidden="true"><Arrow /></span></a>{/each}</div></main>
<style>
.archive{color:var(--ink);padding:35px max(24px,calc((100vw - 850px)/2));font-family:Arial,Helvetica,sans-serif}.archive a{color:inherit;text-decoration:none}.archive-label{font:10px monospace;letter-spacing:1px;color:var(--blue)}.archive h1{font-size:64px;letter-spacing:-3px;margin:18px 0 14px}.archive h1 span{color:var(--blue)}.archive p{font-size:14px;line-height:1.8;color:var(--muted)}.posts{margin-top:45px;margin-bottom:60px}.posts a{display:flex;align-items:baseline;gap:24px;padding:25px 0;border-top:1px solid var(--line)}.posts time{font:11px monospace;color:var(--muted)}.posts h2{font-size:19px;font-weight:500;letter-spacing:-.4px}.posts span{margin-left:auto}.posts a:hover h2{color:var(--blue)}.archive a:focus-visible{outline:2px solid var(--blue);outline-offset:5px}@media(max-width:600px){.posts a{gap:14px}.posts h2{font-size:17px}.archive{padding-top:40px}}
</style>
