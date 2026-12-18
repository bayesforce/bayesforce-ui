<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type TabItem = { value: string; label: string | Snippet; icon?: IconName; disabled?: boolean; badge?: string | number };
  let { items, defaultValue, value = $bindable(defaultValue ?? items.find((item) => !item.disabled)?.value ?? ''), onValueChange, variant = 'line', direction = 'row', size = 'md', class: className = '' }: {
    items: TabItem[]; defaultValue?: string; value?: string; onValueChange?: (value: string) => void;
    variant?: 'line' | 'pill' | 'card'; direction?: 'row' | 'column'; size?: 'sm' | 'md' | 'lg'; class?: string;
  } = $props();
  let list: HTMLElement;

  function select(item: TabItem) {
    if (item.disabled || item.value === value) return;
    value = item.value;
    onValueChange?.(value);
  }
  function keydown(event: KeyboardEvent) {
    const enabled = items.filter((item) => !item.disabled);
    if (!enabled.length) return;
    const forward = direction === 'row' ? 'ArrowRight' : 'ArrowDown';
    const backward = direction === 'row' ? 'ArrowLeft' : 'ArrowUp';
    const current = enabled.findIndex((item) => item.value === (event.target as HTMLElement).dataset.tabValue);
    const next = event.key === forward ? enabled[(current + 1) % enabled.length]
      : event.key === backward ? enabled[(current - 1 + enabled.length) % enabled.length]
      : event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1) : undefined;
    if (!next) return;
    event.preventDefault();
    select(next);
    list.querySelector<HTMLElement>(`[data-tab-value="${CSS.escape(next.value)}"]`)?.focus();
  }
</script>

<div bind:this={list} class={`bf-tabs bf-tabs--${variant} bf-tabs--${direction} bf-tabs--${size} ${className}`} role="tablist" tabindex="-1" aria-orientation={direction === 'column' ? 'vertical' : 'horizontal'} onkeydown={keydown}>
  {#each items as item (item.value)}
    <button type="button" class="bf-tabs__tab" class:bf-tabs__tab--active={value === item.value} role="tab" data-tab-value={item.value} aria-selected={value === item.value} tabindex={value === item.value ? 0 : -1} disabled={item.disabled} onclick={() => select(item)}>
      {#if item.icon}<Icon name={item.icon} size="sm" />{/if}
      <span>{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</span>
      {#if item.badge !== undefined}<span class="bf-tabs__badge">{item.badge}</span>{/if}
    </button>
  {/each}
</div>
