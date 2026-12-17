<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import LeadIcon from './LeadIcon.svelte';
  import type { BadgeColor, BadgeIconName, BadgeSize, BadgeVariant } from './types.js';

  type Placement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
  type Slots = { root?: string; badge?: string; dot?: string; icon?: string; label?: string };
  let {
    children, color = 'primary', variant = 'subtle', size = 'md', dot = false,
    pulse = false, count, overflowCount = 99, showZero = false,
    placement = 'top-right', offset, prefixIcon, prefix, class: className = '', classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLSpanElement> & {
    children?: Snippet; color?: BadgeColor; variant?: BadgeVariant; size?: BadgeSize;
    dot?: boolean; pulse?: boolean; count?: number; overflowCount?: number; showZero?: boolean;
    placement?: Placement; offset?: [number | string, number | string]; prefixIcon?: BadgeIconName;
    prefix?: Snippet;
    classNames?: Slots;
  } = $props();

  // Children plus a count or dot turn the badge into an overlay around caller content.
  let hasCount = $derived(count !== undefined && Number.isFinite(Number(count)));
  let wrapper = $derived(Boolean(children) && (hasCount || dot));
  let visible = $derived(!hasCount || Number(count) !== 0 || showZero);
  let displayCount = $derived(Number(count) > Number(overflowCount) ? `${overflowCount}+` : `${count}`);
  // The offset follows the chosen corner; numeric values are interpreted as pixels.
  let inlineOffset = $derived(offset ? `${placement.includes('right') ? 'right' : 'left'}: ${typeof offset[0] === 'number' ? `${offset[0]}px` : offset[0]}; ${placement.includes('top') ? 'top' : 'bottom'}: ${typeof offset[1] === 'number' ? `${offset[1]}px` : offset[1]};` : '');
</script>

{#snippet badgeContent()}
  {#if visible}
    <span {...attributes} data-bf-color={color} data-variant={variant} data-pulse={pulse}
      class={`bf-badge bf-badge--${size} ${wrapper ? `bf-badge--floating bf-badge--${placement}` : ''} ${wrapper && dot ? 'bf-badge--floating-dot' : ''} ${wrapper ? '' : className} ${classNames.badge ?? ''} ${wrapper ? '' : classNames.root ?? ''}`}
      style={wrapper ? inlineOffset : undefined}
      aria-label={wrapper && dot ? 'New notification' : wrapper && hasCount ? `${displayCount} notifications` : undefined}>
      {#if dot && !wrapper}<span class={`bf-badge-dot ${classNames.dot ?? ''}`} aria-hidden="true"></span>{/if}
      {#if !wrapper && (prefix || prefixIcon)}<span class={classNames.icon ?? ''}>{#if prefix}{@render prefix()}{:else if prefixIcon}<LeadIcon name={prefixIcon} size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />{/if}</span>{/if}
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
  .bf-badge { display: inline-flex; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box; border: 1px solid transparent; border-radius: 999px; white-space: nowrap; font: 700 12px/1 var(--bf-font-body, sans-serif); }
  .bf-badge--sm { min-height: 19px; padding: 3px 8px; font-size: 11px; }
  .bf-badge--md { min-height: 23px; padding: 4px 10px; }
  .bf-badge--lg { min-height: 27px; padding: 6px 12px; font-size: 13px; }
  .bf-badge[data-variant='subtle'] { background: var(--bf-item-soft); color: var(--bf-item-ink); }
  .bf-badge[data-variant='solid'] { background: var(--bf-item-base); color: white; }
  .bf-badge[data-variant='outline'] { border-color: var(--bf-item-base); background: transparent; color: var(--bf-item-ink); }
  .bf-badge-dot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
  .bf-badge-wrapper { position: relative; display: inline-flex; vertical-align: middle; }
  .bf-badge--floating { position: absolute; z-index: 1; min-width: 18px; height: 18px; padding: 2px 5px; box-shadow: 0 0 0 2px white; font-size: 10px; }
  .bf-badge--floating[data-variant='outline'] { background: white; }
  .bf-badge--floating.bf-badge--sm { min-width: 15px; height: 15px; font-size: 9px; }
  .bf-badge--floating.bf-badge--lg { min-width: 22px; height: 22px; font-size: 12px; }
  .bf-badge--top-right { top: 0; right: 0; transform: translate(45%, -45%); }
  .bf-badge--top-left { top: 0; left: 0; transform: translate(-45%, -45%); }
  .bf-badge--bottom-right { bottom: 0; right: 0; transform: translate(45%, 45%); }
  .bf-badge--bottom-left { bottom: 0; left: 0; transform: translate(-45%, 45%); }
  .bf-badge--floating-dot { width: 9px; min-width: 9px; height: 9px; padding: 0; }
  .bf-badge--floating-dot.bf-badge--sm { width: 7px; min-width: 7px; height: 7px; }
  .bf-badge--floating-dot.bf-badge--lg { width: 11px; min-width: 11px; height: 11px; }
  .bf-badge[data-pulse='true'] { animation: bf-badge-pulse 1.8s infinite; }
  @keyframes bf-badge-pulse { 50% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--bf-item-base) 20%, transparent); } }
</style>
