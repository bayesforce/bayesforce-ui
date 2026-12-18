import katex from 'katex';
import { decodeHTML, encodeXML } from 'entities';

export type LatexErrorMode = 'fallback' | 'hide' | 'throw';
const DELIMITERS = /(?:\$\$\s*([\s\S]+?)\s*\$\$|\\\[\s*([\s\S]+?)\s*\\\])|(?:\$(?!\$)\s*([^\$\n]+?)\s*\$|\\\(\s*([\s\S]+?)\s*\\\))/g;

export function renderMath(source: string, block: boolean, errorMode: LatexErrorMode = 'fallback'): string {
  try {
    const html = katex.renderToString(decodeHTML(source), { displayMode: block, throwOnError: true, trust: false, output: 'htmlAndMathml' });
    return block ? `<div class="bf-latex-block">${html}</div>` : `<span class="bf-latex-inline">${html}</span>`;
  } catch (error) {
    if (errorMode === 'throw') throw error;
    if (errorMode === 'hide') return '';
    return `<code class="bf-latex-error">${encodeXML(decodeHTML(source))}</code>`;
  }
}

// Plain segments are escaped unless the caller already received escaped text from sanitize-html.
export function renderMixedMath(input: string, errorMode: LatexErrorMode = 'fallback', escaped = false): string {
  let result = '';
  let end = 0;
  for (const match of input.matchAll(DELIMITERS)) {
    result += escaped ? input.slice(end, match.index) : encodeXML(input.slice(end, match.index));
    const block = match[1] !== undefined || match[2] !== undefined;
    result += renderMath(match[1] ?? match[2] ?? match[3] ?? match[4], block, errorMode);
    end = match.index + match[0].length;
  }
  return result + (escaped ? input.slice(end) : encodeXML(input.slice(end)));
}
