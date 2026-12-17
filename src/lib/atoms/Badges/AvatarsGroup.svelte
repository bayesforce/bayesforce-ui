<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import Avatar from './Avatar.svelte';
  import type { AvatarSize } from './types.js';

  /** Every visible avatar is derived from caller data; the component carries no sample people. */
  export type AvatarItem = { name?: string; src?: string; color?: string };
  type Slots = { root?: string; item?: string; overflow?: string };
  let {
    avatars,
    limit = 4,
    total,
    size = 'md',
    zIndexInverted = false,
    spacing = -8,
    class: className = '',
    classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLDivElement> & {
    avatars: AvatarItem[];
    limit?: number;
    total?: number;
    size?: AvatarSize;
    zIndexInverted?: boolean;
    spacing?: number;
    classNames?: Slots;
  } = $props();

  // Clamp values supplied by controls or paginated data before slicing.
  let visibleCount = $derived(Math.min(avatars.length, Math.max(0, Math.floor(Number(limit) || 0)), Math.max(0, Math.floor(Number(total ?? avatars.length) || 0))));
  let visible = $derived(avatars.slice(0, visibleCount));
  // total can exceed the supplied page of avatars; the remainder becomes the +N pill.
  let overflow = $derived(Math.max(0, Math.floor(Number(total ?? avatars.length) || 0) - visibleCount));
</script>

<div {...attributes} class={`bf-avatars-group ${className} ${classNames.root ?? ''}`}>
  {#each visible as item, index}
    <div class={`bf-avatars-group-item ${classNames.item ?? ''}`} style:z-index={zIndexInverted ? index + 1 : visibleCount - index} style:margin-left={index ? `${spacing}px` : undefined}>
      <Avatar {...item} {size} />
    </div>
  {/each}
  {#if overflow > 0}
    <div class={`bf-avatars-group-item ${classNames.item ?? ''}`} style:z-index={zIndexInverted ? visibleCount + 1 : 0} style:margin-left={visibleCount ? `${spacing}px` : undefined}>
      <span class={`bf-avatars-group-overflow bf-avatars-group-overflow--${size} ${classNames.overflow ?? ''}`} role="status" aria-label={`${overflow} more people`}>+{overflow}</span>
    </div>
  {/if}
</div>

<style>
  .bf-avatars-group { display: inline-flex; align-items: center; vertical-align: middle; }
  .bf-avatars-group-item { position: relative; display: inline-flex; flex: none; border: 2px solid white; border-radius: 50%; }
  .bf-avatars-group-overflow { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--bf-surface-ivory, #f0efeb); color: var(--bf-graphite, #202124); font: 700 12px/1 var(--bf-font-body, sans-serif); }
  .bf-avatars-group-overflow--xs { width: 24px; height: 24px; font-size: 9px; }
  .bf-avatars-group-overflow--sm { width: 32px; height: 32px; font-size: 11px; }
  .bf-avatars-group-overflow--lg { width: 48px; height: 48px; font-size: 14px; }
  .bf-avatars-group-overflow--xl { width: 64px; height: 64px; font-size: 18px; }
</style>
