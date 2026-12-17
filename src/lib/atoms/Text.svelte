<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { TypographyAlign, TypographyColor, TypographyDecoration, TypographyFont, TypographySize } from './typographyTypes.js';
  export type TextElement = 'span' | 'div' | 'label' | 'p' | 'strong' | 'em' | 'small' | 'code' | 'b' | 'i';
  export type TextTransform = 'capitalize' | 'uppercase' | 'lowercase' | 'none';
  let { as = 'span', size = 'sm', color = 'primary', fontFamily = 'default', decoration = 'none', transform = 'none', align = 'left', strong = false, stronger = false, truncate = false, highlighted = false, text, children, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLElement> & { as?: TextElement; size?: TypographySize; color?: TypographyColor; fontFamily?: TypographyFont; decoration?: TypographyDecoration; transform?: TextTransform; align?: TypographyAlign; strong?: boolean; stronger?: boolean; truncate?: boolean | number; highlighted?: boolean; text?: string; children?: Snippet; classNames?: { root?: string } } = $props();
  let content = $derived(typeof truncate === 'number' && truncate > 0 && text && text.length > truncate ? `${text.slice(0, truncate)}…` : text);
</script>
<svelte:element this={as} {...attributes} class={`bf-text bf-typo--${size} bf-typo--${color} bf-typo-font--${fontFamily} bf-typo-decoration--${decoration} bf-typo-align--${align} bf-text-transform--${transform} ${stronger ? 'bf-typo--stronger' : strong ? 'bf-typo--strong' : ''} ${truncate === true ? 'bf-typo--truncate' : ''} ${highlighted ? 'bf-typo--highlighted' : ''} ${className} ${classNames.root ?? ''}`}>
  {#if content !== undefined}{content}{:else if children}{@render children()}{/if}
</svelte:element>
