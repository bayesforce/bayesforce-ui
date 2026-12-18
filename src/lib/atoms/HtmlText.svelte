<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import sanitizeHtml from 'sanitize-html';
  import { renderMixedMath } from './latexRender.js';
  import type { TypographyAlign, TypographyColor, TypographyFont, TypographySize } from './typographyTypes.js';
  export type HtmlTextElement = 'div' | 'span' | 'article' | 'section';
  let { html, children, as = 'div', size = 'md', color = 'primary', fontFamily = 'default', align = 'left', truncate = false, enableLatex = true, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLElement> & { html?: string; children?: Snippet; as?: HtmlTextElement; size?: TypographySize; color?: TypographyColor; fontFamily?: TypographyFont; align?: TypographyAlign; truncate?: boolean | number; enableLatex?: boolean; classNames?: { root?: string } } = $props();

  let safeHtml = $derived.by(() => {
    if (html === undefined) return '';
    let remaining = typeof truncate === 'number' && truncate > 0 ? truncate : Infinity;
    let wasTruncated = false;
    return sanitizeHtml(html, {
      allowedTags: ['p', 'br', 'strong', 'b', 'em', 'i', 'u', 's', 'a', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      allowedAttributes: { a: ['href', 'title', 'target', 'rel'] },
      transformTags: { a: (_tag, attrs) => ({ tagName: 'a', attribs: attrs.target === '_blank' ? { ...attrs, rel: 'noopener noreferrer' } : attrs }) },
      textFilter: (escaped) => {
        let visible = escaped;
        if (Number.isFinite(remaining)) {
          const tokens = escaped.match(/&(?:#(?:x[\da-f]+|\d+)|[a-z][\da-z]+);|[\s\S]/gi) ?? [];
          if (remaining <= 0) { visible = !wasTruncated && tokens.length ? '…' : ''; wasTruncated ||= tokens.length > 0; }
          else if (tokens.length > remaining) { visible = tokens.slice(0, remaining).join('') + '…'; remaining = 0; wasTruncated = true; }
          else remaining -= tokens.length;
        }
        return enableLatex ? renderMixedMath(visible, 'fallback', true) : visible;
      }
    });
  });
</script>
<svelte:element this={as} {...attributes} class={`bf-html-text bf-typo--${size} bf-typo--${color} bf-typo-font--${fontFamily} bf-typo-align--${align} ${truncate === true ? 'bf-typo--truncate' : ''} ${className} ${classNames.root ?? ''}`}>
  {#if html !== undefined}{@html safeHtml}{:else if children}{@render children()}{/if}
</svelte:element>
