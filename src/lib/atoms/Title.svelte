<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import type { TypographyAlign, TypographyColor, TypographyFont } from './typographyTypes.js';
  export type TitleTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  export type TitleWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  let { as = 'h1', color = 'primary', fontFamily = 'default', weight = 'bold', align = 'left', truncate = false, text, children, class: className = '', classNames = {}, ...attributes }: HTMLAttributes<HTMLHeadingElement> & { as?: TitleTag; color?: TypographyColor; fontFamily?: TypographyFont; weight?: TitleWeight; align?: Exclude<TypographyAlign, 'justify'>; truncate?: boolean | number; text?: string; children?: Snippet; classNames?: { root?: string } } = $props();
  let content = $derived(typeof truncate === 'number' && truncate > 0 && text && text.length > truncate ? `${text.slice(0, truncate)}…` : text);
</script>
<svelte:element this={as} {...attributes} class={`bf-title bf-title--${as} bf-typo--${color} bf-typo-font--${fontFamily} bf-title-weight--${weight} bf-typo-align--${align} ${truncate === true ? 'bf-typo--truncate' : ''} ${className} ${classNames.root ?? ''}`}>
  {#if content !== undefined}{content}{:else if children}{@render children()}{/if}
</svelte:element>
