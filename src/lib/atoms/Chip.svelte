<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import LeadIcon from './LeadIcon.svelte';
  import type { BadgeColor, BadgeIconName, BadgeSize, BadgeVariant } from './types.js';

  type Slots = { root?: string; avatar?: string; icon?: string; label?: string; removeButton?: string };
  let {
    children, avatar, prefix, prefixIcon, color = 'primary', variant = 'subtle', shape = 'rounded',
    size = 'md', selected = false, removable = false, disabled = false, onclick, onRemove,
    removeLabel, class: className = '', classNames = {}, ...attributes
  }: Omit<HTMLAttributes<HTMLSpanElement>, 'onclick'> & {
    children: Snippet; avatar?: Snippet; prefix?: Snippet; prefixIcon?: BadgeIconName; color?: BadgeColor;
    variant?: BadgeVariant; shape?: 'rounded' | 'pill'; size?: BadgeSize;
    selected?: boolean; removable?: boolean; disabled?: boolean;
    onclick?: (event: MouseEvent) => void; onRemove?: (event: MouseEvent) => void;
    removeLabel?: string; classNames?: Slots;
  } = $props();
</script>

{#snippet content()}
  {#if avatar}<span class={`bf-chip-avatar ${classNames.avatar ?? ''}`}>{@render avatar()}</span>{/if}
  {#if prefix || prefixIcon}<span class={`bf-chip-icon ${classNames.icon ?? ''}`}>{#if prefix}{@render prefix()}{:else if prefixIcon}<LeadIcon name={prefixIcon} size={size === 'sm' ? 12 : size === 'lg' ? 16 : 14} />{/if}</span>{/if}
  <span class={classNames.label ?? ''}>{@render children()}</span>
{/snippet}

<!-- Separate buttons keep selection and removal keyboard accessible without nested controls. -->
<span {...attributes} data-bf-color={color} data-variant={variant} data-selected={selected} data-disabled={disabled} class={`bf-chip bf-chip--${size} bf-chip--${shape} ${className} ${classNames.root ?? ''}`}>
  {#if onclick}
    <button type="button" class="bf-chip-main" aria-pressed={selected} {disabled} onclick={onclick}>{@render content()}</button>
  {:else}
    <span class="bf-chip-main">{@render content()}</span>
  {/if}
  {#if removable}
    <button type="button" class={`bf-chip-remove ${classNames.removeButton ?? ''}`} aria-label={removeLabel ?? 'Remove'} {disabled} onclick={onRemove}>
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13" /></svg>
    </button>
  {/if}
</span>

<style>
  .bf-chip { display: inline-flex; align-items: center; box-sizing: border-box; border: 1px solid transparent; font: 600 13px/1.2 var(--bf-font-body, sans-serif); transition: background 150ms ease, border-color 150ms ease; }
  .bf-chip--rounded { border-radius: 8px; }
  .bf-chip--pill { border-radius: 999px; }
  .bf-chip--sm { min-height: 28px; font-size: 12px; }
  .bf-chip--md { min-height: 34px; }
  .bf-chip--lg { min-height: 40px; font-size: 14px; }
  .bf-chip[data-variant='subtle'] { background: var(--bf-item-soft); border-color: var(--bf-item-line); color: var(--bf-item-ink); }
  .bf-chip[data-variant='solid'] { background: var(--bf-item-base); border-color: var(--bf-item-base); color: white; }
  .bf-chip[data-variant='outline'] { background: transparent; border-color: var(--bf-item-base); color: var(--bf-item-ink); }
  .bf-chip[data-selected='true'] { box-shadow: inset 0 0 0 1px currentColor; }
  .bf-chip[data-disabled='true'] { opacity: 0.5; }
  .bf-chip-main { display: inline-flex; align-items: center; gap: 6px; min-height: inherit; padding: 4px 10px; border: 0; border-radius: inherit; background: transparent; color: inherit; font: inherit; white-space: nowrap; }
  button.bf-chip-main { cursor: pointer; }
  .bf-chip--lg .bf-chip-main { padding: 6px 12px; }
  .bf-chip-avatar { display: inline-flex; align-items: center; }
  .bf-chip-remove { display: grid; place-items: center; width: 24px; height: 24px; margin-right: 4px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
  .bf-chip-remove:hover:not(:disabled) { background: color-mix(in srgb, currentColor 12%, transparent); }
  .bf-chip :global(button:focus-visible) { outline: 2px solid var(--bf-graphite, #202124); outline-offset: 2px; }
</style>
