<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardElement = 'div' | 'article' | 'section' | 'aside' | 'li';
  export type CardVariant = 'outlined' | 'elevated' | 'plain';
  export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

  let {
    as = 'div',
    variant = 'outlined',
    padding = 'md',
    children,
    class: className = '',
    classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLElement> & {
    as?: CardElement;
    variant?: CardVariant;
    padding?: CardPadding;
    children: Snippet;
    classNames?: { root?: string };
  } = $props();
</script>

<svelte:element this={as} {...attributes} class={`bf-card bf-card--${variant} bf-card--${padding} ${className} ${classNames.root ?? ''}`}>
  {@render children()}
</svelte:element>

<style>
  .bf-card { box-sizing: border-box; min-width: 0; border-radius: 10px; background: #fff; color: var(--bf-graphite, #202124); font-family: var(--bf-font-body, sans-serif); }
  .bf-card--outlined { border: 1px solid var(--bf-border-gray, #e7e7e4); }
  .bf-card--elevated { border: 1px solid #e9ebe9; box-shadow: 0 8px 28px #2021240d, 0 1px 3px #2021240a; }
  .bf-card--plain { border: 0; background: transparent; }
  .bf-card--none { padding: 0; }
  .bf-card--sm { padding: 1rem; }
  .bf-card--md { padding: 1.5rem; }
  .bf-card--lg { padding: 2rem; }
</style>
