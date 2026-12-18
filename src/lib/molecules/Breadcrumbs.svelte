<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import { ICON_MAP, type IconName } from '../atoms/iconCatalogue.js';

  export type BreadcrumbItem = { label: string | Snippet; href?: string; icon?: IconName; onClick?: (event: MouseEvent) => void };
  let { items, separator = 'ChevronRight', showHomeIcon = true, homeHref = '/', class: className = '' }: {
    items: BreadcrumbItem[]; separator?: IconName | string | Snippet; showHomeIcon?: boolean; homeHref?: string; class?: string;
  } = $props();
</script>

<nav class={`bf-breadcrumbs ${className}`} aria-label="Breadcrumb">
  <ol>
    {#if showHomeIcon}
      <li><a href={homeHref} aria-label="Home"><Icon name="Home" size="sm" /></a></li>
      {#if items.length}<li class="bf-breadcrumbs__separator" aria-hidden="true">{#if typeof separator === 'function'}{@render separator()}{:else if separator in ICON_MAP}<Icon name={separator as IconName} size="xs" />{:else}{separator}{/if}</li>{/if}
    {/if}
    {#each items as item, index}
      <li>
        {#if index === items.length - 1}
          <span class="bf-breadcrumbs__current" aria-current="page">{#if item.icon}<Icon name={item.icon} size="xs" />{/if}{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</span>
        {:else if item.href}
          <a href={item.href} onclick={item.onClick}>{#if item.icon}<Icon name={item.icon} size="xs" />{/if}{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</a>
        {:else if item.onClick}
          <button type="button" onclick={item.onClick}>{#if item.icon}<Icon name={item.icon} size="xs" />{/if}{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</button>
        {:else}
          <span>{#if item.icon}<Icon name={item.icon} size="xs" />{/if}{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</span>
        {/if}
      </li>
      {#if index < items.length - 1}<li class="bf-breadcrumbs__separator" aria-hidden="true">{#if typeof separator === 'function'}{@render separator()}{:else if separator in ICON_MAP}<Icon name={separator as IconName} size="xs" />{:else}{separator}{/if}</li>{/if}
    {/each}
  </ol>
</nav>
