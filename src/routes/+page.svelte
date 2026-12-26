<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
 import Topography from '$lib/components/topography.svelte';

 interface PostMetadata { title: string; date: string; category: string; description: string }
 const modules = import.meta.glob<PostMetadata>('./blog/*.svx', { eager: true, import: 'metadata' });
 const posts = Object.entries(modules)
  .map(([path, metadata]) => ({ ...metadata, slug: path.replace('./blog/', '').replace('.svx', '') }))
  .sort((a, b) => b.date.localeCompare(a.date));
 const latest = posts[0];
 const selected = ['making-api-integrations-repeatable', 'building-form-abstractions-that-multiply-team-velocity']
  .map(slug => posts.find(post => post.slug === slug))
  .filter((post): post is typeof posts[number] => !!post && post.slug !== latest?.slug);
 function month(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
 }
</script>

<svelte:head>
 <title>Ernesto Arellano — Full-stack engineer</title>
 <meta name="description" content="Full-stack software engineer with 15 years of experience. Building across React, TypeScript, and Node.js with AI-native workflows, from requirements through delivery." />
</svelte:head>

<main class="home">
 <section class="hero" aria-labelledby="name">
  <Topography />
  <div class="hero-top"><span>SOFTWARE ENGINEER</span><span title="Imperial, California">32.85° N / 115.57° W</span></div>
  <div class="hero-name"><span class="small-label">A work in progress, always.</span><h1 id="name">Ernesto<br />Arellano<span class="period">.</span></h1></div>
  <div class="hero-bottom"><span>IDEA / IMPLEMENTATION / DELIVERY</span><a href="#introduction" aria-label="Explore the introduction"><Arrow direction="down-left" /></a></div>
 </section>

 <section id="introduction" class="introduction chapter" aria-labelledby="intro-heading">
  <div class="chapter-label"><span class="eyebrow"><span class="status-dot"></span> BUILDING AT SWITCH</span><p class="margin-note">15 years of building.<br />Still finding better ways.</p></div>
  <div class="intro-copy"><h2 id="intro-heading">Full-stack engineering.<br /><span>From idea to delivery.</span></h2><p>I build applications across React, TypeScript, and Node.js, with an eye for the experience people use and the systems behind it.</p><p>AI-native development and agentic workflows are central to how I work: shaping requirements, planning the approach, orchestrating agents, and staying responsible for what ships.</p><a class="text-link" href="/about">A little more about me <Arrow /></a></div>
 </section>

 <section id="writing" class="chapter writing" aria-labelledby="writing-heading">
  <div class="chapter-label"><span class="eyebrow">01 / FIELD NOTES</span><h2 id="writing-heading">Thinking<br /> out loud.</h2><p class="margin-note">Decisions from the work.<br />Ideas worth sharing.</p><a class="text-link" href="/blog">All {posts.length} essays <Arrow /></a></div>
  <div class="writing-content">
   {#if latest}
    <a class="latest" href="/blog/{latest.slug}"><div class="post-meta"><span>LATEST / {latest.category}</span><time datetime={latest.date}>{month(latest.date)}</time></div><h3>{latest.title}</h3><p>{latest.description}</p><span class="read-link">Read the essay <Arrow /></span></a>
   {/if}
   {#each selected as essay}
    <a class="essay" href="/blog/{essay.slug}"><div class="post-meta"><span>{essay.category}</span><time datetime={essay.date}>{month(essay.date)}</time></div><div class="essay-body"><div><h3>{essay.title}</h3><p>{essay.description}</p></div><span class="essay-arrow"><Arrow /></span></div></a>
   {/each}
  </div>
 </section>

 <section id="experience" class="chapter experience" aria-labelledby="experience-heading">
  <div class="chapter-label"><span class="eyebrow">02 / EXPERIENCE</span><h2 id="experience-heading">Along the way.</h2><p class="margin-note">The teams, platforms,<br />and foundations behind the work.</p></div>
  <div class="jobs">
   <div class="job">
    <div class="job-heading"><h3>Switch</h3><span class="job-date">2026 — Now</span></div><p class="job-role">Software Engineer II</p>
    <p>I drive delivery across a cross-functional engineering pod while staying hands-on with the code. My work spans clarifying requirements, shaping technical direction, implementation, testing, and delivery.</p>
    <p>AI-native workflows are central to how I work: breaking down problems, orchestrating agents, reviewing their output, and bringing the pieces together. Just as much of the job is collaborating across disciplines and making sure we’re solving the right problems.</p>
    <a class="text-link" href="/blog/from-engineer-to-orchestrator">On becoming an orchestrator <Arrow /></a>
   </div>
   <div class="job">
    <div class="job-heading"><h3>Dispel</h3><span class="job-date">2022 — 2025</span></div><p class="job-role">Software Engineer II</p>
    <p>I led front-end modernization for an industrial control systems platform, guiding a 10-engineer team through a major architectural transformation and establishing shared patterns for how we built software.</p>
    <p>I built Sunnyside, an accessible design system on Radix UI, alongside reusable form abstractions and component standards. I also addressed performance bottlenecks and modernized the build pipeline to reduce CI times—giving the team stronger foundations and less repetitive work.</p>
    <a class="text-link" href="/blog/establishing-component-standards-that-accelerate-development">On establishing component standards <Arrow /></a>
   </div>
  </div>
 </section>

 <section class="chapter personal" aria-labelledby="personal-heading">
  <div class="chapter-label"><span class="eyebrow">03 / OUTSIDE THE WORK</span><h2 id="personal-heading">Curious<br /> by nature.</h2></div>
  <div><p>Hiking, running, cycling, or trying something in the kitchen. Reading whatever catches my interest, with Queens of the Stone Age in the rotation. And making time for family along the way.</p><p class="personal-note">The topography is a little piece of that life, brought into this one.</p><a class="text-link" href="/about">Read my README <Arrow /></a></div>
 </section>
</main>

<style>
 .home{max-width:1100px;margin:auto;padding:0 56px 58px;color:var(--ink)}a{color:inherit;text-decoration:none}
 .hero{position:relative;overflow:hidden;background:var(--hero-blue);color:#fff;min-height:440px;padding:30px 36px;display:flex;flex-direction:column;justify-content:space-between}
 .hero-top,.hero-bottom{position:relative;display:flex;justify-content:space-between;align-items:center;gap:20px;font:10px/1.5 monospace;letter-spacing:1.4px}
 .hero-name{position:relative;margin:40px 0 24px}.small-label{font-size:12px;color:#d2e0f7}.hero h1{font-size:clamp(70px,9.5vw,118px);line-height:.91;letter-spacing:-7px;font-weight:700;margin:18px 0 0}.period{color:#b5d6a0}.hero-bottom>a{display:grid;place-items:center;font-size:32px;min-width:44px;min-height:44px}.hero-bottom>a:hover{color:#b5d6a0}.hero a:focus-visible{outline-color:white}
 .chapter{display:grid;grid-template-columns:1fr 2fr;gap:40px;padding:42px 0;border-top:1px solid var(--line);scroll-margin-top:28px}.chapter>div{min-width:0}.chapter-label{padding-top:4px}
 .eyebrow,.job-date{font:9px/1.7 monospace;letter-spacing:.8px;color:var(--muted)}.status-dot{display:inline-block;width:6px;height:6px;background:#7b9b5d;border-radius:50%;margin-right:6px}.margin-note{font-size:12px;line-height:1.9;color:var(--muted);margin:15px 0 22px}.chapter-label h2{font-size:28px;letter-spacing:-.9px;font-weight:500;line-height:1.2;margin:16px 0 0}
 .introduction{border-top:0;padding:57px 0 51px}.intro-copy h2{font-size:clamp(27px,3.2vw,38px);line-height:1.2;letter-spacing:-1.2px;font-weight:500;margin:0 0 25px}.intro-copy h2>span{color:var(--soft-ink)}.intro-copy p{font-size:14px;line-height:1.95;color:var(--body-text);margin:0 0 16px;max-width:580px}.intro-copy>.text-link{display:inline-block;margin-top:7px}.text-link,.read-link{font-size:11px;line-height:1.8;font-weight:600}.text-link{color:var(--blue)}.text-link:hover{text-decoration:underline;text-underline-offset:4px}
 .latest{display:block;background:var(--surface);border:1px solid var(--line);padding:27px 28px;margin-bottom:7px}.post-meta{display:flex;justify-content:space-between;align-items:center;gap:15px;font:9px/1.8 monospace;letter-spacing:.25px;color:var(--muted)}.post-meta>span{color:var(--blue)}.post-meta time{white-space:nowrap}.latest h3{font-size:29px;letter-spacing:-.9px;font-weight:500;line-height:1.2;margin:20px 0 14px}.latest p,.essay p{font-size:12px;line-height:1.9;color:var(--muted);margin:0}.read-link{display:inline-block;color:var(--blue);margin-top:23px}.latest:hover h3,.essay:hover h3{color:var(--blue)}
 .essay{display:block;padding:25px 0;border-bottom:1px solid var(--line)}.essay:last-child{border-bottom:0;padding-bottom:0}.essay-body{display:flex;justify-content:space-between;align-items:center;gap:25px;margin-top:12px}.essay h3{font-size:22px;line-height:1.35;letter-spacing:-.5px;font-weight:500;margin:0 0 10px}.essay-arrow{font-size:22px;color:var(--muted);flex-shrink:0;transition:transform .15s}.essay:hover .essay-arrow{transform:translate(3px,-3px);color:var(--blue)}
 .job+.job{border-top:1px solid var(--line);margin-top:30px;padding-top:30px}.job-heading{display:flex;justify-content:space-between;align-items:center;gap:20px}.job h3{font-size:21px;font-weight:500;letter-spacing:-.5px;margin:0}.job-date{white-space:nowrap}.job p{font-size:13px;line-height:1.95;color:var(--body-text);margin:0 0 16px}.job .job-role{font-size:11px;color:var(--muted);margin:6px 0 20px}.job .text-link{display:inline-block;margin-top:3px}
 .personal{padding-bottom:0}.personal p{font-size:14px;line-height:1.95;color:var(--body-text);margin:0 0 16px;max-width:570px}.personal .personal-note{font-size:12px;color:var(--muted)}
 @media(min-width:1400px){.home{max-width:1160px}.hero{min-height:480px}.hero h1{font-size:130px}}
 @media(max-width:700px){.home{padding:0 22px 45px}.hero{padding:24px;min-height:390px}.hero-top{font-size:8px;letter-spacing:.7px}.hero-top>span:last-child{display:none}.hero h1{font-size:clamp(65px,14vw,100px);letter-spacing:-4px}.hero-bottom{font-size:7px;letter-spacing:.7px}.chapter{grid-template-columns:1fr;gap:25px;padding:29px 0}.chapter-label{padding-top:0}.chapter-label h2{font-size:27px;margin-top:12px}.chapter-label h2 br{display:none}.introduction{padding:35px 0 32px;gap:21px}.introduction .margin-note{display:none}.intro-copy h2{font-size:28px}.intro-copy p{font-size:13px}.margin-note{margin:12px 0 14px}.latest{padding:23px}.latest h3{font-size:26px}.post-meta{font-size:8px;gap:10px}.essay-body{gap:18px}.essay h3{font-size:20px}.personal{padding-bottom:0}.personal p{font-size:13px}}
 @media(prefers-reduced-motion:reduce){.essay-arrow{transition:none}}
</style>
