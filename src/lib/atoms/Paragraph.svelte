<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { TypographyAlign, TypographyColor, TypographyDecoration, TypographyFont } from './typographyTypes.js';
  export type ParagraphElement = 'p' | 'div' | 'span' | 'article' | 'section';
  export type ParagraphSize = 'sm' | 'md' | 'lg';
  let { as = 'p', size = 'md', color = 'primary', fontFamily = 'default', decoration = 'none', align = 'left', strong = false, lineClamp, text, children, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLElement> & { as?: ParagraphElement; size?: ParagraphSize; color?: TypographyColor; fontFamily?: TypographyFont; decoration?: TypographyDecoration; align?: TypographyAlign; strong?: boolean; lineClamp?: number; text?: string; children?: Snippet; classNames?: { root?: string } } = $props();
</script>
<svelte:element this={as} {...attributes} class={`bf-paragraph bf-paragraph--${size} bf-typo--${color} bf-typo-font--${fontFamily} bf-typo-decoration--${decoration} bf-typo-align--${align} ${strong ? 'bf-typo--strong' : ''} ${lineClamp && lineClamp > 0 ? 'bf-paragraph--clamped' : ''} ${className} ${classNames.root ?? ''}`} style:--bf-line-clamp={lineClamp}>
  {#if text !== undefined}{text}{:else if children}{@render children()}{/if}
</svelte:element>
