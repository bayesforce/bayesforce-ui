<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { renderMath, renderMixedMath } from './latexRender.js';
  import type { LatexErrorMode } from './latexRender.js';
  export type LatexTextElement = 'div' | 'span' | 'p' | 'section';
  let { text = '', math, block = false, inline = false, errorMode = 'fallback', as, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLElement> & { text?: string; math?: string; block?: boolean; inline?: boolean; errorMode?: LatexErrorMode; as?: LatexTextElement; classNames?: { root?: string } } = $props();
  let element = $derived(as ?? (inline ? 'span' : 'div'));
  let html = $derived(block || inline ? renderMath(math ?? text, block, errorMode) : renderMixedMath(math ?? text, errorMode));
</script>
<svelte:element this={element} {...attributes} class={`bf-latex-text ${className} ${classNames.root ?? ''}`}>{@html html}</svelte:element>
