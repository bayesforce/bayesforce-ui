<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type AccordionItem = {
    id: string;
    title: string;
    content?: string;
    subtitle?: string;
    icon?: IconName;
    disabled?: boolean;
    badge?: string;
  };
  export type AccordionClassNames = {
    item?: string;
    trigger?: string;
    icon?: string;
    title?: string;
    subtitle?: string;
    badge?: string;
    chevron?: string;
    panel?: string;
    body?: string;
  };

  let {
    items = [], defaultValue = '', value = $bindable(defaultValue), multiple = false,
    variant = 'bordered', size = 'md', chevronPosition = 'right',
    onValueChange, renderContent, class: className = '', classNames = {}
  }: {
    items?: AccordionItem[];
    value?: string | string[];
    defaultValue?: string | string[];
    multiple?: boolean;
    variant?: 'bordered' | 'separated' | 'flush' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    chevronPosition?: 'left' | 'right';
    onValueChange?: (value: string | string[]) => void;
    renderContent?: Snippet<[AccordionItem]>;
    class?: string;
    classNames?: AccordionClassNames;
  } = $props();

  const instanceId = $props.id();
  const isOpen = (id: string) => Array.isArray(value) ? value.includes(id) : value === id;

  function toggle(id: string) {
    if (multiple) {
      const selected = Array.isArray(value) ? value : value ? [value] : [];
      value = selected.includes(id) ? selected.filter((entry) => entry !== id) : [...selected, id];
    } else {
      value = isOpen(id) ? '' : id;
    }
    onValueChange?.(value);
  }
</script>

<div class={`bf-accordion bf-accordion--${variant} bf-accordion--${size} ${className}`}>
  {#each items as item, index (item.id)}
    {@const triggerId = `${instanceId}-trigger-${index}`}
    {@const panelId = `${instanceId}-panel-${index}`}
    <section class={`bf-accordion__item ${isOpen(item.id) ? 'bf-accordion__item--open' : ''} ${item.icon ? 'bf-accordion__item--with-icon' : ''} ${chevronPosition === 'left' ? 'bf-accordion__item--chevron-left' : ''} ${classNames.item ?? ''}`}>
      <h3 class="bf-accordion__heading">
        <button
          id={triggerId}
          type="button"
          class={`bf-accordion__trigger ${chevronPosition === 'left' ? 'bf-accordion__trigger--left' : ''} ${classNames.trigger ?? ''}`}
          disabled={item.disabled}
          aria-expanded={isOpen(item.id)}
          aria-controls={panelId}
          onclick={() => toggle(item.id)}
        >
          {#if item.icon}<span class={`bf-accordion__icon ${classNames.icon ?? ''}`}><Icon name={item.icon} size="sm" /></span>{/if}
          <span class="bf-accordion__titles">
            <strong class={classNames.title ?? ''}>{item.title}</strong>
            {#if item.subtitle}<small class={classNames.subtitle ?? ''}>{item.subtitle}</small>{/if}
          </span>
          {#if item.badge}<span class={`bf-accordion__badge ${classNames.badge ?? ''}`}>{item.badge}</span>{/if}
          <span class={`bf-accordion__chevron ${classNames.chevron ?? ''}`} aria-hidden="true"><Icon name="ChevronDown" size="xs" /></span>
        </button>
      </h3>
      <div id={panelId} class={`bf-accordion__panel ${classNames.panel ?? ''}`} role="region" aria-labelledby={triggerId} hidden={!isOpen(item.id)}>
        <div class={`bf-accordion__body ${classNames.body ?? ''}`}>
          {#if renderContent}{@render renderContent(item)}{:else}{item.content}{/if}
        </div>
      </div>
    </section>
  {/each}
</div>
