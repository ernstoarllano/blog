import Prism from 'prismjs';
import 'prismjs/components/prism-typescript.js';

// Svelte owns the rendered code. Prism's automatic DOM pass would remove its
// update markers and leave old code visible when a comparison changes.
Prism.manual = true;

export function highlightCode(code: string, language: string) {
 const grammar = Prism.languages[language];
 return grammar ? Prism.highlight(code, grammar, language)
  : code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
