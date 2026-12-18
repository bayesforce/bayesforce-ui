<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  import type { BadgeColor, BadgeIconName, BadgeSize, BadgeVariant } from './types.js';

  type Placement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  type Slots = { root?: string; badge?: string; dot?: string; icon?: string; label?: string };
  let {
    children, color = 'primary', variant = 'subtle', size = 'md', dot = false, floating = false,
    pulse = false, count, overflowCount = 99, showZero = false,
    placement = 'top-right', offset, prefixIcon, prefix, class: className = '', classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLSpanElement> & {
    children?: Snippet; color?: BadgeColor; variant?: BadgeVariant; size?: BadgeSize;
    dot?: boolean; floating?: boolean; pulse?: boolean; count?: number; overflowCount?: number; showZero?: boolean;
    placement?: Placement; offset?: [number | string, number | string]; prefixIcon?: BadgeIconName;
    prefix?: Snippet;
    classNames?: Slots;
  } = $props();

  // Floating mode is explicit: a dot and label must never be mistaken for an overlay.
  let hasCount = $derived(count !== undefined && Number.isFinite(Number(count)));
  let wrapper = $derived(floating && Boolean(children) && (hasCount || dot));
  let visible = $derived(!hasCount || Number(count) !== 0 || showZero);
  let displayCount = $derived(Number(count) > Number(overflowCount) ? `${overflowCount}+` : `${count}`);
  // The offset follows the chosen corner; numeric values are interpreted as pixels.
  let inlineOffset = $derived(offset ? `${placement.includes('right') ? 'right' : 'left'}: ${typeof offset[0] === 'number' ? `${offset[0]}px` : offset[0]}; ${placement.includes('top') ? 'top' : 'bottom'}: ${typeof offset[1] === 'number' ? `${offset[1]}px` : offset[1]};` : '');
</script>

{#snippet badgeContent()}
  {#if visible}
    <span {...attributes} data-bf-color={color} data-variant={variant} data-pulse={pulse}
      role={wrapper ? 'status' : undefined}
      class={`bf-badge bf-badge--${size} ${wrapper ? `bf-badge--floating bf-badge--${placement}` : ''} ${wrapper && dot ? 'bf-badge--floating-dot' : ''} ${wrapper ? '' : className} ${classNames.badge ?? ''} ${wrapper ? '' : classNames.root ?? ''}`}
      style={wrapper ? inlineOffset : undefined}
      aria-label={wrapper && dot ? 'New notification' : wrapper && hasCount ? `${displayCount} notifications` : undefined}>
      {#if dot && !wrapper}<span class={`bf-badge-dot ${classNames.dot ?? ''}`} aria-hidden="true"></span>{/if}
      {#if !wrapper && (prefix || prefixIcon)}<span class={classNames.icon ?? ''}>{#if prefix}{@render prefix()}{:else if prefixIcon}<Icon name={prefixIcon} size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />{/if}</span>{/if}
      {#if hasCount && !(wrapper && dot)}<span class={classNames.label ?? ''}>{displayCount}</span>
      {:else if !wrapper && children}<span class={classNames.label ?? ''}>{@render children()}</span>{/if}
    </span>
  {/if}
{/snippet}

{#if wrapper}
  <span class={`bf-badge-wrapper ${className} ${classNames.root ?? ''}`}>
    {@render children?.()}
    {@render badgeContent()}
  </span>
{:else}
  {@render badgeContent()}
{/if}

<style>
  .bf-badge { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; border: 1px solid transparent; border-radius: 999px; white-space: nowrap; font: 650 12px/1 var(--bf-font-body, sans-serif); letter-spacing: 0.01em; }
  .bf-badge--sm { min-height: 19px; padding: 3px 8px; font-size: 11px; }
  .bf-badge--md { min-height: 23px; padding: 4px 10px; }
  .bf-badge--lg { min-height: 27px; padding: 6px 12px; font-size: 13px; }
  .bf-badge[data-variant='subtle'] { border-color: var(--bf-item-line); background: var(--bf-item-soft); color: var(--bf-item-ink); }
  .bf-badge[data-variant='solid'] { background: var(--bf-item-base); color: white; }
  .bf-badge[data-bf-color='warning'][data-variant='solid'] { background: #8b642a; }
  .bf-badge[data-variant='outline'] { border-color: var(--bf-item-base); background: transparent; color: var(--bf-item-ink); }
  .bf-badge-dot { flex: none; width: 7px; height: 7px; border-radius: 50%; background: var(--bf-item-base); }
  .bf-badge-wrapper { position: relative; display: inline-flex; vertical-align: middle; }
  .bf-badge--floating { position: absolute; z-index: 1; min-width: 20px; height: 20px; padding: 2px 6px; border: 1px solid white; box-shadow: 0 2px 7px rgb(32 33 36 / 12%), 0 0 0 2px white; font-size: 10px; font-variant-numeric: tabular-nums; }
  .bf-badge--floating[data-variant='outline'] { background: white; }
  .bf-badge--floating.bf-badge--sm { min-width: 16px; height: 16px; font-size: 9px; }
  .bf-badge--floating.bf-badge--lg { min-width: 24px; height: 24px; font-size: 12px; }
  .bf-badge--top-right { top: 0; right: 0; transform: translate(38%, -38%); }
  .bf-badge--top-left { top: 0; left: 0; transform: translate(-38%, -38%); }
  .bf-badge--bottom-right { bottom: 0; right: 0; transform: translate(38%, 38%); }
  .bf-badge--bottom-left { bottom: 0; left: 0; transform: translate(-38%, 38%); }
  .bf-badge.bf-badge--floating-dot { width: 10px; min-width: 10px; min-height: 10px; height: 10px; padding: 0; background: var(--bf-item-base); }
  .bf-badge.bf-badge--floating-dot.bf-badge--sm { width: 8px; min-width: 8px; min-height: 8px; height: 8px; }
  .bf-badge.bf-badge--floating-dot.bf-badge--lg { width: 12px; min-width: 12px; min-height: 12px; height: 12px; }
  .bf-badge[data-pulse='true'] .bf-badge-dot,
  .bf-badge--floating-dot[data-pulse='true'] { animation: bf-badge-pulse 2.2s ease-out infinite; }
  @keyframes bf-badge-pulse { 50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--bf-item-base) 12%, transparent); } }
</style>
