<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import Tooltip from '../molecules/Tooltip.svelte';
  import SidebarEntry from './SidebarItem.svelte';
  import type { SidebarClassNames, SidebarItem } from './sidebar.js';

  let { item, depth = 0, activeId, collapsed, expandedIds, collapsedTooltips, preserveCollapsedLayout, classNames, onSelect, onToggle }: {
    item: SidebarItem; depth?: number; activeId: string; collapsed: boolean; expandedIds: string[];
    collapsedTooltips: boolean; preserveCollapsedLayout: boolean; classNames: SidebarClassNames; onSelect: (item: SidebarItem, event: MouseEvent) => void; onToggle: (item: SidebarItem) => void;
  } = $props();
  let hasChildren = $derived(!!item.items?.length);
  let expanded = $derived(expandedIds.includes(item.id));
  function activate(event: MouseEvent) {
    if (item.disabled) { event.preventDefault(); return; }
    item.onClick?.(event, item);
    onSelect(item, event);
    if (hasChildren) onToggle(item);
  }
</script>

<li class="bf-sidebar__entry" class:bf-sidebar__entry--sub={depth > 0}>
  {#snippet content()}
    {#if item.icon}<Icon name={item.icon} size="sm" class={classNames.icon ?? ''} />{/if}
    <span class={`bf-sidebar__label ${classNames.label ?? ''}`}>{#if typeof item.label === 'string'}{item.label}{:else}{@render item.label()}{/if}</span>
    {#if item.badge !== undefined}<span class={`bf-sidebar__badge ${classNames.badge ?? ''}`}>{item.badge}</span>{/if}
    {#if hasChildren}<span class={`bf-sidebar__caret ${expanded ? 'bf-sidebar__caret--open' : ''} ${classNames.caret ?? ''}`}><Icon name="ChevronRight" size="xs" /></span>{/if}
  {/snippet}
  {#snippet entry()}
    {#if item.href && !hasChildren}
      <a href={item.disabled ? undefined : item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} aria-current={activeId === item.id ? 'page' : undefined} aria-disabled={item.disabled || undefined} class={`bf-sidebar__item ${depth ? classNames.subItem ?? '' : classNames.item ?? ''} ${activeId === item.id ? depth ? classNames.activeSubItem ?? '' : classNames.activeItem ?? '' : ''}`} class:bf-sidebar__item--active={activeId === item.id} class:bf-sidebar__item--disabled={item.disabled} style:--bf-sidebar-depth={depth} onclick={activate}>{@render content()}</a>
    {:else}
      <button type="button" aria-current={activeId === item.id ? 'page' : undefined} aria-expanded={hasChildren ? !collapsed && expanded : undefined} disabled={item.disabled} class={`bf-sidebar__item ${depth ? classNames.subItem ?? '' : classNames.item ?? ''} ${activeId === item.id ? depth ? classNames.activeSubItem ?? '' : classNames.activeItem ?? '' : ''}`} class:bf-sidebar__item--active={activeId === item.id} style:--bf-sidebar-depth={depth} onclick={activate}>{@render content()}</button>
    {/if}
  {/snippet}
  {#if collapsed && collapsedTooltips && typeof item.label === 'string'}
    <Tooltip content={item.label} placement="right">{@render entry()}</Tooltip>
  {:else}{@render entry()}{/if}
  {#if hasChildren && expanded && (!collapsed || preserveCollapsedLayout)}
    <ul class="bf-sidebar__sublist" aria-hidden={collapsed} inert={collapsed}>
      {#each item.items ?? [] as child (child.id)}
        <SidebarEntry item={child} depth={depth + 1} {activeId} {collapsed} {expandedIds} {collapsedTooltips} {preserveCollapsedLayout} {classNames} {onSelect} {onToggle} />
      {/each}
    </ul>
  {/if}
</li>
