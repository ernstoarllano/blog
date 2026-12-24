<script lang="ts">
 import { page } from '$app/state';
</script>
<header class="site-header">
 <a class="wordmark" href="/" aria-label="Ernesto Arellano home">ea<span> /</span></a>
 <nav aria-label="Main navigation">
  <a href="/blog" aria-current={page.url.pathname.startsWith('/blog') ? 'page' : undefined}>Writing</a>
  <a href="/#experience">Experience</a>
  <a href="/about" aria-current={page.url.pathname === '/about' ? 'page' : undefined}>About ↗</a>
 </nav>
</header>
<style>
 .site-header{max-width:1100px;margin:auto;padding:0 56px;height:100px;display:flex;align-items:center;justify-content:space-between;font-family:Arial,Helvetica,sans-serif}.wordmark{font-size:30px;font-weight:800;letter-spacing:-2px}.wordmark span{color:var(--blue)}nav{display:flex;gap:30px;font-size:12px}a{text-decoration:none;color:var(--ink)}nav a:hover,nav a[aria-current]{color:var(--blue)}@media(min-width:1400px){.site-header{max-width:1160px}}@media(max-width:700px){.site-header{height:78px;padding:0 22px}nav{gap:20px;font-size:11px}}
</style>
