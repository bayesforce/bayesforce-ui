<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type AccordionItem = { id: string; title: string; content: string; subtitle?: string; icon?: IconName; disabled?: boolean; badge?: string };
  let { items = [], defaultValue = '', value = $bindable(defaultValue), multiple = false, variant = 'bordered', size = 'md', chevronPosition = 'right', onValueChange, class: className = '' }: {
    items?: AccordionItem[]; value?: string | string[]; defaultValue?: string | string[]; multiple?: boolean; variant?: 'bordered' | 'separated' | 'flush' | 'ghost'; size?: 'sm' | 'md' | 'lg'; chevronPosition?: 'left' | 'right'; onValueChange?: (value: string | string[]) => void; class?: string;
  } = $props();
  let instanceId = $props.id();
  function isOpen(id: string) { return Array.isArray(value) ? value.includes(id) : value === id; }
  function toggle(id: string) {
    if (multiple) {
      const selected = Array.isArray(value) ? value : value ? [value] : [];
      value = selected.includes(id) ? selected.filter((entry) => entry !== id) : [...selected, id];
    } else value = isOpen(id) ? '' : id;
    onValueChange?.(value);
  }
</script>

<div class={`bf-accordion bf-accordion--${variant} bf-accordion--${size} ${className}`}>
  {#each items as item (item.id)}
    <section class="bf-accordion__item" class:bf-accordion__item--open={isOpen(item.id)}>
      <h3 class="bf-accordion__heading">
        <button type="button" class="bf-accordion__trigger" disabled={item.disabled} aria-expanded={isOpen(item.id)} aria-controls={`${instanceId}-${item.id}`} onclick={() => toggle(item.id)}>
          {#if chevronPosition === 'left'}<span class="bf-accordion__chevron"><Icon name="ArrowDown" size="sm" /></span>{/if}
          {#if item.icon}<Icon name={item.icon} size="sm" />{/if}
          <span class="bf-accordion__titles"><strong>{item.title}</strong>{#if item.subtitle}<small>{item.subtitle}</small>{/if}</span>
          {#if item.badge}<span class="bf-accordion__badge">{item.badge}</span>{/if}
          {#if chevronPosition === 'right'}<span class="bf-accordion__chevron"><Icon name="ArrowDown" size="sm" /></span>{/if}
        </button>
      </h3>
      <div id={`${instanceId}-${item.id}`} class="bf-accordion__panel" role="region" hidden={!isOpen(item.id)}><div class="bf-accordion__body">{item.content}</div></div>
    </section>
  {/each}
</div>
