<script lang="ts">
 const modules = import.meta.glob<{ metadata: { title: string; date: string } }>('./*.svx', { eager: true });
 const posts = Object.entries(modules).map(([path, post]) => ({ ...post.metadata, slug: path.replace('./', '').replace('.svx', '') })).sort((a, b) => b.date.localeCompare(a.date));
</script>
<svelte:head><title>Writing — Ernesto Arellano</title></svelte:head>
<main class="archive"><span class="archive-label">NOTES FROM THE WORK /</span><h1>Writing<span>.</span></h1><p>Notes on systems, shared foundations, and the changing craft of software.</p><div class="posts">{#each posts as post}<a href="/blog/{post.slug}"><time datetime={post.date}>{post.date.slice(0, 4)}</time><h2>{post.title}</h2><span aria-hidden="true">↗</span></a>{/each}</div></main>
<style>
.archive{color:#222b29;padding:35px max(24px,calc((100vw - 850px)/2));font-family:Arial,Helvetica,sans-serif}.archive a{color:inherit;text-decoration:none}.archive-label{font:10px monospace;letter-spacing:1px;color:#1557c0}.archive h1{font-size:64px;letter-spacing:-3px;margin:18px 0 14px}.archive h1 span{color:#1557c0}.archive p{font-size:14px;line-height:1.8;color:#626a62}.posts{margin-top:45px;margin-bottom:60px}.posts a{display:flex;align-items:baseline;gap:24px;padding:25px 0;border-top:1px solid #dcded6}.posts time{font:11px monospace;color:#626a62}.posts h2{font-size:19px;font-weight:500;letter-spacing:-.4px}.posts span{margin-left:auto}.posts a:hover h2{color:#1557c0}.archive a:focus-visible{outline:2px solid #1557c0;outline-offset:5px}@media(max-width:600px){.posts a{gap:14px}.posts h2{font-size:17px}.archive{padding-top:40px}}
</style>
