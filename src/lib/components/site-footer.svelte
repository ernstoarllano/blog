<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
</script>
<footer class="site-footer"><div><a class="name" href="/">Ernesto Arellano<span> /</span></a><p>Thoughtfully built. Always evolving.</p></div><div class="links"><a href="https://github.com/ernstoarllano">GitHub <Arrow /></a><a href="https://www.linkedin.com/in/ernstoarllano">LinkedIn <Arrow /></a></div><span class="year">© {new Date().getFullYear()}</span></footer>
<style>
 .site-footer{max-width:988px;margin:0 auto;border-top:1px solid var(--line);padding:28px 0 36px;display:flex;align-items:center;gap:30px;font-family:Arial,Helvetica,sans-serif}.name{font-size:12px;font-weight:600}.name span{color:var(--blue)}p{font-size:10px;color:var(--muted);margin:6px 0 0}.links{display:flex;gap:22px;margin-left:auto;font-size:11px}.year{font:9px monospace;color:var(--muted)}a{color:var(--ink);text-decoration:none}a:hover{color:var(--blue)}@media(min-width:1400px){.site-footer{max-width:1048px}}@media(max-width:1100px){.site-footer{margin:0 56px}}@media(max-width:700px){.site-footer{margin:0 22px;flex-wrap:wrap;gap:22px}.links{margin-left:0}.year{margin-left:auto}}
</style>
