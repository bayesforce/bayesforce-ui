<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  export type DividerOrientation = 'horizontal' | 'vertical';
  export type DividerVariant = 'solid' | 'dashed' | 'dotted';
  export type DividerLabelPosition = 'left' | 'center' | 'right';

  let {
    orientation = 'horizontal',
    variant = 'solid',
    labelPosition = 'center',
    dashed = false,
    children,
    class: className = '',
    classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLDivElement> & {
    orientation?: DividerOrientation;
    variant?: DividerVariant;
    labelPosition?: DividerLabelPosition;
    dashed?: boolean;
    children?: Snippet;
    classNames?: { root?: string; label?: string };
  } = $props();
</script>

<div {...attributes} class={`bf-divider bf-divider--${orientation} bf-divider--${dashed ? 'dashed' : variant} bf-divider--label-${labelPosition} ${className} ${classNames.root ?? ''}`} role="separator" aria-orientation={orientation}>
  {#if orientation === 'horizontal'}
    <span class="line" aria-hidden="true"></span>
    {#if children}<span class={`label ${classNames.label ?? ''}`}>{@render children()}</span>{/if}
    <span class="line" aria-hidden="true"></span>
  {/if}
</div>

<style>
  .bf-divider { box-sizing: border-box; flex: none; color: #68746b; font: 650 .75rem/1.3 var(--bf-font-body, sans-serif); }
  .bf-divider--horizontal { display: flex; align-items: center; width: 100%; margin: 1rem 0; }
  .line { flex: 1; min-width: 0; border-top: 1px solid var(--bf-border-gray, #e7e7e4); }
  .label { padding: 0 1rem; white-space: nowrap; }
  .bf-divider--dashed .line { border-top-style: dashed; }
  .bf-divider--dotted .line { border-top-style: dotted; }
  .bf-divider--label-left:has(.label) .line:first-child,.bf-divider--label-right:has(.label) .line:last-child { flex: 0 0 8%; }
  .bf-divider--vertical { display: inline-block; align-self: stretch; min-height: 1em; width: 1px; margin: 0 .65rem; border-left: 1px solid var(--bf-border-gray, #e7e7e4); }
  .bf-divider--vertical.bf-divider--dashed { border-left-style: dashed; }
  .bf-divider--vertical.bf-divider--dotted { border-left-style: dotted; }
</style>
