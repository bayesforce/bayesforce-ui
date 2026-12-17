<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { ICON_MAP, type IconGlyph, type IconName } from './iconCatalogue.js';

  export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  type Slots = { root?: string; svg?: string };

  let {
    name,
    icon,
    size = 'md',
    color,
    strokeWidth = 1.75,
    interactive = false,
    class: className = '',
    classNames = {},
    'aria-label': label,
    ...attributes
  }: Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
    /** Use a catalogue name, or provide icon data directly for a custom glyph. */
    name?: IconName;
    icon?: IconGlyph;
    size?: IconSize;
    /** Inherits the surrounding text color when omitted. */
    color?: string;
    strokeWidth?: number;
    interactive?: boolean;
    classNames?: Slots;
    'aria-label'?: string;
  } = $props();

  const sizes = { xs: 14, sm: 16, md: 20, lg: 24, xl: 32 } as const;
  let pixels = $derived(typeof size === 'number' ? size : sizes[size]);
  let glyph = $derived(icon ?? (name ? ICON_MAP[name] : undefined));

  // Hugeicons data uses React-style attribute names. Normalize them before SVG output.
  // Rendering the paths in Svelte also makes icons visible during server rendering.
  function svgAttributes(attributes: Readonly<Record<string, string | number>>, width: number) {
    const result: Record<string, string | number> = {};
    for (const [key, value] of Object.entries(attributes)) {
      if (key !== 'key') result[key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)] = value;
    }
    result['stroke-width'] = width;
    return result;
  }
</script>

{#if glyph}
  <span
    {...attributes}
    class={`bf-icon ${interactive ? 'bf-icon--interactive' : ''} ${className} ${classNames.root ?? ''}`}
    style:width={`${pixels}px`}
    style:height={`${pixels}px`}
    style:color={color}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : 'true'}
  >
    <svg class={classNames.svg ?? ''} width={pixels} height={pixels} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {#each glyph as [tag, pathAttributes]}
        <svelte:element this={tag} {...svgAttributes(pathAttributes, strokeWidth)} />
      {/each}
    </svg>
  </span>
{/if}

<style>
  .bf-icon { display: inline-flex; flex: none; align-items: center; justify-content: center; vertical-align: middle; line-height: 1; }
  .bf-icon svg { display: block; width: 100%; height: 100%; }
  .bf-icon--interactive { transition: opacity 150ms ease, transform 150ms ease; }
  .bf-icon--interactive:hover { opacity: 0.72; transform: translateY(-1px); }
  @media (prefers-reduced-motion: reduce) { .bf-icon--interactive { transition: none; } }
</style>
