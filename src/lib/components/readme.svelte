<script lang="ts">
 import Arrow from '$lib/components/arrow.svelte';
 import Topography from '$lib/components/topography.svelte';
</script>

<div class="about-page">
 <header class="about-intro">
  <span class="eyebrow">A LITTLE MORE ABOUT ME /</span>
  <h1>My README<span>.</span></h1>
  <p class="lead">Full-stack engineer.<br /><span>Curious by nature.</span></p>
  <p class="location">BASED IN IMPERIAL, CALIFORNIA</p>
 </header>

 <section class="chapter" aria-labelledby="background-heading">
  <h2 id="background-heading"><span class="number">01 /</span> A little background</h2>
  <div class="chapter-body">
   <p>My first project was a website for my local movie theater in Imperial, California. Fifteen years later, I’m building software platforms and still drawn to making useful things and getting the details right.</p>
   <p>I’m a full-stack software engineer working across React, Next.js, TypeScript, and Node.js. I care about how the whole application comes together: the experience people interact with, the services behind it, and the architecture that helps it scale.</p>
   <p>AI-native development and agentic workflows are central to how I work. At Switch, I bring AI into the full development lifecycle, from Jira requirements and planning through implementation, testing, and delivery. I break down the work, orchestrate agents, review their output, and take responsibility for the result.</p>
   <a class="text-link" href="/#experience">More about my work <Arrow /></a>
  </div>
 </section>

 <section class="chapter" aria-labelledby="approach-heading">
  <h2 id="approach-heading"><span class="number">02 /</span> How I approach the work</h2>
  <div class="chapter-body principles">
   <div>
    <h3>Build foundations that help everyone.</h3>
    <p>At Dispel, I built Sunnyside, a design system on Radix UI, alongside form libraries and shared patterns. I enjoy finding the repeated friction in a team’s work and turning it into something nobody has to solve from scratch again.</p>
    <a class="text-link" href="/blog/building-form-abstractions-that-multiply-team-velocity">The thinking behind those abstractions <Arrow /></a>
   </div>
   <div>
    <h3>Own the feature from idea to delivery.</h3>
    <p>I like staying involved across the full path: understanding the problem, planning the approach, building across the stack, and testing what we deliver. Writing, diagrams, and small, reviewable steps help me clarify the thinking and keep the work moving with product and design.</p>
   </div>
   <div>
    <h3>Bring conviction. Stay open.</h3>
    <p>I ask questions, assume good intent, and change my mind when someone brings a better approach. I like working closely with product and design, helping a teammate debug, and making the work easier to do together.</p>
   </div>
  </div>
 </section>

 <section class="chapter outdoors" aria-labelledby="outside-heading">
  <h2 id="outside-heading"><span class="number">03 /</span> Outside the keyboard</h2>
  <div class="chapter-body">
   <div class="terrain-card" aria-hidden="true"><Topography /><span>OFF THE CLOCK / ON THE TRAIL</span></div>
   <p>I enjoy hiking, running, and cycling. The contour lines around this site are a nod to that part of my life: spending time outdoors and exploring.</p>
   <p>I also love cooking, photography, and drawing. Culinary school is on my bucket list. I enjoy reading without sticking to a particular subject. Rick Rubin’s <em>The Creative Act</em> has been an interesting read, and I’ve been enjoying Andrew Huberman’s <em>Protocols</em>.</p>
   <p>Music is another constant, with artists like Queens of the Stone Age in the rotation.</p>
   <p>Remote work gives me more time with my family, which matters a lot to me. And whether I’m working or taking a break, there’s a good chance a cold brew or iced matcha is nearby.</p>
  </div>
 </section>

 <div class="closing"><p>More of my thinking lives in the writing.</p><a class="text-link" href="/blog">Explore the essays <Arrow /></a></div>
</div>

<style>
 .about-page{max-width:1100px;margin:auto;padding:35px 56px 70px;color:var(--ink)}
 .eyebrow,.location,.number{font:10px/1.6 monospace;letter-spacing:1px;color:var(--muted)}
 .eyebrow{color:var(--blue)}
 h1{font-size:clamp(44px,6vw,72px);font-weight:600;line-height:1.08;letter-spacing:-3px;margin:20px 0 32px}
 h1>span{color:var(--blue)}
 .lead{font-size:clamp(27px,3.5vw,39px);line-height:1.25;letter-spacing:-1.2px;margin:0}
 .lead>span{color:var(--soft-ink)}
 .location{margin:23px 0 0;font-size:9px}
 .about-intro{padding-bottom:48px}
 .chapter{display:grid;grid-template-columns:1fr 2fr;gap:32px;border-top:1px solid var(--line);padding:34px 0 40px}
 h2{font-size:14px;font-weight:500;line-height:1.6;margin:3px 0 0}
 .number{display:block;margin-bottom:9px;font-size:9px}
 .chapter-body{min-width:0;max-width:590px}
 .chapter-body p{font-size:15px;line-height:1.9;color:var(--body-text);margin:0 0 18px}
 .chapter-body p:last-child{margin-bottom:0}
 h3{font-size:18px;font-weight:500;letter-spacing:-.35px;line-height:1.4;margin:0 0 12px}
 .principles{display:grid;gap:32px}
 .text-link{font-size:12px;font-weight:600;line-height:1.8;color:var(--blue);text-decoration:none}
 .text-link:hover{text-decoration:underline;text-underline-offset:4px}
 .terrain-card{position:relative;overflow:hidden;height:180px;background:var(--hero-blue);margin:0 0 26px}
 .terrain-card>span{position:absolute;bottom:20px;left:22px;color:white;font:9px monospace;letter-spacing:1px}
 .closing{border-top:1px solid var(--line);padding:28px 0 0;display:flex;justify-content:space-between;align-items:center;gap:20px}
 .closing p{font-size:12px;line-height:1.8;color:var(--muted);margin:0}
 @media(min-width:1400px){.about-page{max-width:1160px}}
 @media(max-width:700px){.about-page{padding:22px 24px 50px}.about-intro{padding-bottom:32px}h1{letter-spacing:-2px;margin-bottom:24px}.chapter{grid-template-columns:1fr;gap:24px;padding:25px 0 32px}h2{font-size:15px}.number{display:inline;margin-right:10px}.chapter-body p{font-size:15px}.principles{gap:26px}.terrain-card{height:165px}.closing{flex-direction:column;align-items:flex-start;gap:10px}}
</style>
