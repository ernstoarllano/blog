<script lang="ts">
 import { onMount } from 'svelte';
 let { diagram, title = 'Architecture flow', description = '' }: { diagram: string; title?: string; description?: string } = $props();
 let container: HTMLDivElement;
 let viewer: HTMLDialogElement;
 let ready = $state(false);
 let failed = $state(false);
 let imageUrl = $state('');
 let zoom = $state(1);
 let naturalWidth = $state(600);

 function releaseViewer() { if (imageUrl) URL.revokeObjectURL(imageUrl); imageUrl = ''; }
 function refreshImage() {
  const svg = container.querySelector('svg');
  if (!svg) return;
  naturalWidth = svg.viewBox.baseVal.width || 600;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(naturalWidth));
  clone.setAttribute('height', String(svg.viewBox.baseVal.height));
  clone.removeAttribute('style');
  const next = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' }));
  if (imageUrl) URL.revokeObjectURL(imageUrl);
  imageUrl = next;
 }
 function openViewer() {
  refreshImage();
  zoom = Math.max(.5, Math.min(1, (innerWidth - 80) / naturalWidth));
  viewer.showModal();
 }

 onMount(() => {
  let disposed = false;
  let rendering = false;
  let pending = false;
  const library = import('mermaid');
  async function render() {
   pending = true;
   if (rendering) return;
   rendering = true;
   try {
    const mermaid = (await library).default;
    while (pending && !disposed) {
     pending = false;
     const styles = getComputedStyle(document.documentElement);
     const dark = styles.colorScheme === 'dark';
     const color = (name: string) => styles.getPropertyValue(name).trim();
     mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      htmlLabels: false,
      theme: 'base',
      fontFamily: 'Arial, Helvetica, sans-serif',
      flowchart: { htmlLabels: false, curve: 'basis', nodeSpacing: 30, rankSpacing: 34, padding: 15 },
      themeVariables: {
       darkMode: dark, fontSize: '13px',
       background: color('--surface'),
       primaryColor: dark ? '#25322c' : '#f5f4ef',
       primaryTextColor: color('--ink'), primaryBorderColor: dark ? '#697e6d' : '#9da99d',
       lineColor: color('--muted'), edgeLabelBackground: color('--surface'),
       secondaryColor: dark ? '#263c50' : '#dbe8fa', tertiaryColor: color('--surface')
      },
      themeCSS: `
       .node rect { rx: 7px; ry: 7px; }
       .node polygon, .node rect, .node path { stroke-width: 1px; }
       .node.healthy rect, .node.healthy polygon { fill: ${dark ? '#294333' : '#e2eddd'}; stroke: ${dark ? '#97ba8c' : '#78936c'}; }
       .node.failure rect, .node.failure polygon { fill: ${dark ? '#462d2c' : '#f2e1db'}; stroke: ${dark ? '#db9b8e' : '#b47766'}; }
       .node.recovery rect, .node.recovery polygon { fill: ${dark ? '#3c3828' : '#efe9d4'}; stroke: ${dark ? '#c5b77b' : '#a2945d'}; }
       .node.decision polygon { fill: ${dark ? '#263c50' : '#e0e9f6'}; stroke: ${dark ? '#9cbeff' : '#7d9bc5'}; }
      `
     });
     const result = await mermaid.render(`diagram-${crypto.randomUUID()}`, diagram);
     if (!disposed) {
      container.innerHTML = result.svg;
      const svg = container.querySelector('svg');
      svg?.setAttribute('role', 'img');
      svg?.setAttribute('aria-label', `${title}. ${description}`);
      result.bindFunctions?.(container);
      ready = true;
      failed = false;
      if (viewer.open) refreshImage();
     }
    }
   } catch (error) {
    if (!disposed) { failed = true; ready = false; }
    console.error('Unable to render diagram', error);
   } finally { rendering = false; }
  }
  const observer = new MutationObserver(() => { void render(); });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  void render();
  return () => { disposed = true; observer.disconnect(); releaseViewer(); };
 });
</script>

<figure class="diagram-panel">
 <figcaption><div><span class="eyebrow">SYSTEM FLOW /</span><span class="diagram-title">{title}</span></div><button type="button" onclick={openViewer} disabled={!ready} aria-label="Enlarge {title}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg> Enlarge</button></figcaption>
 <div class="diagram-stage">
  {#if !ready && !failed}<p class="loading" role="status">Drawing the flow…</p>{/if}
  {#if failed}<p class="loading" role="status">The diagram couldn’t load.</p><details><summary>View diagram source</summary><pre>{diagram}</pre></details>{/if}
  <div class="graphic" bind:this={container}></div>
 </div>
 {#if description}<p class="diagram-caption">{description}</p>{/if}
</figure>

<dialog bind:this={viewer} aria-label={title} onclose={releaseViewer}>
 <div class="viewer-heading"><span>{title}</span><button type="button" onclick={() => viewer.close()} aria-label="Close diagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div>
 <div class="zoom-controls" role="group" aria-label="Diagram zoom"><button type="button" onclick={() => zoom = Math.max(.5, zoom - .25)} disabled={zoom <= .5} aria-label="Zoom out">−</button><output aria-live="polite">{Math.round(zoom * 100)}%</output><button type="button" onclick={() => zoom = Math.min(2.5, zoom + .25)} disabled={zoom >= 2.5} aria-label="Zoom in">+</button></div>
 <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need to pan an enlarged diagram.) -->
 <div class="viewer-canvas" tabindex="0" role="region" aria-label="Scrollable enlarged diagram">{#if imageUrl}<img src={imageUrl} alt={`${title}. ${description}`} style:width="{naturalWidth * zoom}px" />{/if}</div>
</dialog>

<style>
 .diagram-panel{margin:26px 0;border:1px solid var(--line);border-radius:4px;background:var(--surface);overflow:hidden;min-width:0}
 figcaption{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:14px 18px;border-bottom:1px solid var(--line)}figcaption>div{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}.eyebrow{font:9px/1.5 monospace;letter-spacing:.6px;color:var(--blue)}.diagram-title{font-size:11px;color:var(--muted)}
 button{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex-shrink:0;min-height:36px;padding:6px 8px;font:10px monospace;color:var(--muted);border:0;background:transparent;cursor:pointer}button:hover:not(:disabled){color:var(--blue)}button:disabled{opacity:.4;cursor:default}button:focus-visible,.viewer-canvas:focus-visible{outline:2px solid var(--blue);outline-offset:-3px}
 .diagram-stage{padding:28px 18px}.graphic :global(svg){display:block;margin:auto;max-width:100%;height:auto}.diagram-panel .diagram-caption{font-size:12px;line-height:1.85;color:var(--muted);padding:16px 20px;margin:0;border-top:1px solid var(--line)}.diagram-panel .loading{font-size:12px;color:var(--muted);text-align:center;margin:20px 0}.diagram-stage details{font-size:12px;color:var(--muted)}.diagram-stage pre{font-size:11px;overflow-x:auto}
 dialog{padding:0;margin:auto;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:var(--ink);width:min(1000px,94vw);max-width:94vw;max-height:92svh}dialog::backdrop{background:#0009}.viewer-heading{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:14px 20px;border-bottom:1px solid var(--line);font-size:13px}.viewer-heading button{width:40px;height:40px}.zoom-controls{display:flex;justify-content:center;align-items:center;gap:12px;border-bottom:1px solid var(--line)}.zoom-controls button{min-width:44px;min-height:44px;font-size:20px}.zoom-controls output{font:11px monospace;color:var(--muted);min-width:42px;text-align:center}.viewer-canvas{overflow:auto;max-height:calc(92svh - 130px);padding:28px;overscroll-behavior:contain}.viewer-canvas img{display:block;max-width:none;height:auto;margin:0 auto}
 @media(max-width:700px){figcaption{padding:10px 12px;gap:8px}.diagram-stage{padding:20px 10px}.diagram-panel .diagram-caption{padding:13px 15px;font-size:11px}.diagram-title{font-size:10px}.viewer-heading{padding:10px 14px}.viewer-canvas{padding:16px}}
</style>
