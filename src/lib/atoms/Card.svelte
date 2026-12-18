<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  export type CardElement = 'div' | 'article' | 'section' | 'main' | 'header' | 'footer' | 'aside' | 'li';
  export type CardVariant = 'default' | 'glass' | 'subtle' | 'ghost';
  export type CardElevation = 'none' | 'sm' | 'md' | 'lg';
  export type CardRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl';
  export type CardPadding = 'none' | 'sm' | 'md' | 'lg' | number | (string & {});

  let {
    as = 'div',
    variant = 'default',
    elevation = 'sm',
    radius = 'md',
    bordered = true,
    hoverable = false,
    padding = 'md',
    children,
    class: className = '',
    classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLElement> & {
    as?: CardElement;
    variant?: CardVariant;
    elevation?: CardElevation;
    radius?: CardRadius;
    bordered?: boolean;
    hoverable?: boolean;
    padding?: CardPadding;
    children: Snippet;
    classNames?: { root?: string };
  } = $props();

  let paddingValue = $derived(typeof padding === 'number' ? `${padding}px` : ({ none: '0', sm: '1rem', md: '1.5rem', lg: '2rem' } as Record<string, string>)[padding] ?? padding);
</script>

<svelte:element
  this={as}
  {...attributes}
  class={`bf-card bf-card--${variant} bf-card--elevation-${elevation} bf-card--radius-${radius} ${bordered ? 'bf-card--bordered' : ''} ${hoverable ? 'bf-card--hoverable' : ''} ${className} ${classNames.root ?? ''}`}
  style:padding={paddingValue}
>
  {@render children()}
</svelte:element>

<style>
  .bf-card { box-sizing: border-box; min-width: 0; color: var(--bf-graphite, #202124); font-family: var(--bf-font-body, sans-serif); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
  .bf-card--default { background: white; }
  .bf-card--glass { background: #ffffffbf; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
  .bf-card--subtle { background: var(--bf-surface-ivory, #f6f6f4); }
  .bf-card--ghost { background: transparent; }
  .bf-card--bordered { border: 1px solid var(--bf-border-gray, #e7e7e4); }
  .bf-card--radius-none { border-radius: 0; }
  .bf-card--radius-sm { border-radius: 6px; }
  .bf-card--radius-md { border-radius: 10px; }
  .bf-card--radius-lg { border-radius: 16px; }
  .bf-card--radius-xl { border-radius: 24px; }
  .bf-card--elevation-none { box-shadow: none; }
  .bf-card--elevation-sm { box-shadow: 0 2px 8px #2021240a; }
  .bf-card--elevation-md { box-shadow: 0 6px 18px #20212412; }
  .bf-card--elevation-lg { box-shadow: 0 12px 30px #2021241a; }
  .bf-card--hoverable:hover { transform: translateY(-2px); border-color: #bfc9c0; box-shadow: 0 12px 28px #20212418; }
  @media (prefers-reduced-motion: reduce) { .bf-card { transition: none; } .bf-card--hoverable:hover { transform: none; } }
</style>
