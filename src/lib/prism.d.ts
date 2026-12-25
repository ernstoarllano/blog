declare module 'prismjs' {
 type Grammar = Record<string, unknown>;
 const Prism: {
  manual: boolean;
  languages: Record<string, Grammar>;
  highlight(code: string, grammar: Grammar, language: string): string;
 };
 export default Prism;
}
declare module 'prismjs/components/prism-typescript.js';
