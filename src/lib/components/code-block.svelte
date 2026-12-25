<script lang="ts">
 import { onDestroy } from 'svelte';
 import { highlightCode } from '$lib/highlight';

 let { code, language = 'typescript', title = 'Code example', previewLines = 16 }: {
  code: string; language?: string; title?: string; previewLines?: number;
 } = $props();
 let expanded = $state(false);
 let copyState = $state<'idle' | 'copied' | 'failed'>('idle');
 let timer: ReturnType<typeof setTimeout> | undefined;
 const source = $derived(code.trim());
 const lines = $derived(source.split('\n'));
 const shortened = $derived(lines.length > previewLines && !expanded);
 const visible = $derived(shortened ? lines.slice(0, previewLines).join('\n') : source);
 const highlighted = $derived(highlightCode(visible, language));
 $effect(() => { code; expanded = false; copyState = 'idle'; clearTimeout(timer); });
 onDestroy(() => clearTimeout(timer));
 async function copyCode() {
  try {
   await navigator.clipboard.writeText(source);
   copyState = 'copied';
  } catch { copyState = 'failed'; }
  clearTimeout(timer);
  timer = setTimeout(() => copyState = 'idle', 2500);
 }
</script>

<figure class="snippet">
 <figcaption><div class="snippet-label"><span class="language">{language === 'typescript' ? 'TS' : language.toUpperCase()}</span><span>{title}</span></div><button class="copy" type="button" onclick={copyCode} aria-label="Copy full code example">
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>
  <span>{copyState === 'copied' ? 'Copied' : 'Copy'}</span>
 </button></figcaption>
 <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need to scroll long code lines.) -->
 <div class="code-scroll" tabindex="0" role="region" aria-label="{title}, {language} code">
  <pre><code class="language-{language}">{@html highlighted}</code></pre>
 </div>
 <span class="sr-only" role="status">{copyState === 'copied' ? 'Full example copied to clipboard.' : copyState === 'failed' ? 'Copy unavailable. Select the code to copy it manually.' : ''}</span>
 {#if lines.length > previewLines}<button class="expand" type="button" onclick={() => expanded = !expanded} aria-expanded={expanded}><span>{shortened ? `Show all ${lines.length} lines` : 'Show less'}</span><svg class:open={expanded} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" focusable="false"><path d="m5 9 7 7 7-7"/></svg></button>{/if}
</figure>

<style>
 .snippet{--syntax-comment:#617267;--syntax-keyword:#7843a0;--syntax-string:#426c32;--syntax-function:#175a98;--syntax-number:#934e22;margin:26px 0;border:1px solid var(--line);border-radius:4px;background:var(--surface);overflow:hidden;min-width:0}
 :global(:root[data-theme="dark"]) .snippet{--syntax-comment:#9aafa0;--syntax-keyword:#c5a3e6;--syntax-string:#afd49c;--syntax-function:#9cbeff;--syntax-number:#efbc8c}
 @media(prefers-color-scheme:dark){:global(:root:not([data-theme="light"])) .snippet{--syntax-comment:#9aafa0;--syntax-keyword:#c5a3e6;--syntax-string:#afd49c;--syntax-function:#9cbeff;--syntax-number:#efbc8c}}
 figcaption{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:10px 16px;border-bottom:1px solid var(--line);font:10px/1.5 monospace;color:var(--muted)}.snippet-label{display:flex;align-items:center;gap:11px;min-width:0}.language{font-size:9px;color:var(--blue);border-right:1px solid var(--line);padding-right:11px;flex-shrink:0}
 button{cursor:pointer;font:10px/1.5 monospace;color:var(--muted);background:transparent;border:0}.copy{display:flex;align-items:center;gap:6px;min-height:30px;flex-shrink:0;padding:4px 0 4px 7px}.copy:hover,.expand:hover{color:var(--blue)}button:focus-visible,.code-scroll:focus-visible{outline:2px solid var(--blue);outline-offset:-3px}
 .code-scroll{max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin}.snippet pre{margin:0;padding:21px 20px;font:12px/1.85 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;color:var(--ink);tab-size:2;white-space:pre;overflow:visible;max-width:none}.snippet code{font:inherit;white-space:inherit;background:none;padding:0;border-radius:0}
 .expand{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;padding:12px 16px;border-top:1px solid var(--line)}.open{transform:rotate(180deg)}
 .snippet :global(.token.comment),.snippet :global(.token.prolog){color:var(--syntax-comment)}.snippet :global(.token.keyword),.snippet :global(.token.operator){color:var(--syntax-keyword)}.snippet :global(.token.string),.snippet :global(.token.template-string),.snippet :global(.token.attr-value){color:var(--syntax-string)}.snippet :global(.token.function),.snippet :global(.token.class-name){color:var(--syntax-function)}.snippet :global(.token.number),.snippet :global(.token.boolean){color:var(--syntax-number)}.snippet :global(.token.punctuation){color:var(--muted)}
 @media(max-width:700px){figcaption{padding:8px 12px;font-size:9px}.snippet pre{padding:17px 15px;font-size:11px}.snippet-label{gap:8px}.language{padding-right:8px}}
</style>
