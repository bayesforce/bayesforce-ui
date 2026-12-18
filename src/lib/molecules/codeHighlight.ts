import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import python from 'highlight.js/lib/languages/python';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';

hljs.registerLanguage('bash', bash);
hljs.registerLanguage('css', css);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('json', json);
hljs.registerLanguage('python', python);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('xml', xml);

const aliases: Record<string, string> = { js: 'javascript', ts: 'typescript', sh: 'bash', shell: 'bash', html: 'xml' };
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

/** Keep syntax spans balanced on every line so each row can be highlighted independently. */
export function highlightCodeLines(code: string, language: string, enabled: boolean): string[] {
  const normalizedLanguage = aliases[language.toLowerCase()] ?? language.toLowerCase();
  let html = escapeHtml(code);
  if (enabled && hljs.getLanguage(normalizedLanguage)) {
    try { html = hljs.highlight(code, { language: normalizedLanguage, ignoreIllegals: true }).value; }
    catch { /* Unknown or malformed language input still appears as escaped plain text. */ }
  }

  const lines: string[] = [];
  const openTags: string[] = [];
  let line = '';
  for (const part of html.split(/(<span\b[^>]*>|<\/span>|\n)/g)) {
    if (part === '\n') {
      lines.push(line + '</span>'.repeat(openTags.length));
      line = openTags.join('');
    } else if (part.startsWith('<span')) {
      openTags.push(part);
      line += part;
    } else if (part === '</span>') {
      openTags.pop();
      line += part;
    } else {
      line += part;
    }
  }
  lines.push(line);
  return lines;
}
