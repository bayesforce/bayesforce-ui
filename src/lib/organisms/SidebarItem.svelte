<script lang="ts">
  import { tick } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import Popover from '../molecules/Popover.svelte';
  import Tooltip from '../molecules/Tooltip.svelte';
  import SidebarEntry from './SidebarItem.svelte';
  import type { SidebarClassNames, SidebarItem } from './sidebar.js';

  let { item, depth = 0, activeId, collapsed, expandedIds, collapsedTooltips, classNames, onSelect, onToggle }: {
    item: SidebarItem; depth?: number; activeId: string; collapsed: boolean; expandedIds: string[];
    collapsedTooltips: boolean; classNames: SidebarClassNames; onSelect: (item: SidebarItem, event: MouseEvent) => void; onToggle: (item: SidebarItem) => void;
  } = $props();
  let hasChildren = $derived(!!item.items?.length);
  let expanded = $derived(expandedIds.includes(item.id));
  type FlyoutEntry = { item: SidebarItem; depth: number; heading: boolean };
  function flatten(nodes: SidebarItem[], level = 0): FlyoutEntry[] {
    return nodes.flatMap((node) => node.items?.length
      ? [{ item: node, depth: level, heading: true }, ...flatten(node.items, level + 1)]
      : [{ item: node, depth: level, heading: false }]);
  }
  let flyoutEntries = $derived(flatten(item.items ?? []));

  function activate(event: MouseEvent) {
    if (item.disabled) { event.preventDefault(); return; }
    // A collapsed parent opens its flyout and leaves the sidebar width alone.
    if (collapsed && hasChildren) { event.preventDefault(); return; }
    item.onClick?.(event, item);
    onSelect(item, event);
    if (hasChildren) onToggle(item);
  }
  function selectFlyout(child: SidebarItem, event: MouseEvent) {
    if (child.disabled) { event.preventDefault(); return; }
    child.onClick?.(event, child);
    onSelect(child, event);
  }
  async function keydown(event: KeyboardEvent) {
    if (!collapsed || !hasChildren || !['ArrowRight', 'ArrowDown', 'Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    const trigger = event.currentTarget as HTMLElement;
    await tick();
    const panelId = trigger.getAttribute('aria-controls');
    if (panelId) document.getElementById(panelId)?.querySelector<HTMLElement>('.bf-sidebar__flyout-item:not([aria-disabled="true"]):not(:disabled)')?.focus();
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
      <a href={item.disabled ? undefined : item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} aria-label={collapsed ? typeof item.label === 'string' ? item.label : item.id : undefined} aria-current={activeId === item.id ? 'page' : undefined} aria-disabled={item.disabled || undefined} class={`bf-sidebar__item ${depth ? classNames.subItem ?? '' : classNames.item ?? ''} ${activeId === item.id ? depth ? classNames.activeSubItem ?? '' : classNames.activeItem ?? '' : ''}`} class:bf-sidebar__item--active={activeId === item.id} class:bf-sidebar__item--disabled={item.disabled} style:--bf-sidebar-depth={depth} onclick={activate}>{@render content()}</a>
    {:else}
      <button type="button" aria-label={collapsed ? typeof item.label === 'string' ? item.label : item.id : undefined} aria-current={activeId === item.id ? 'page' : undefined} aria-expanded={hasChildren && !collapsed ? expanded : undefined} disabled={item.disabled} class={`bf-sidebar__item ${depth ? classNames.subItem ?? '' : classNames.item ?? ''} ${activeId === item.id ? depth ? classNames.activeSubItem ?? '' : classNames.activeItem ?? '' : ''}`} class:bf-sidebar__item--active={activeId === item.id} style:--bf-sidebar-depth={depth} onkeydown={keydown} onclick={activate}>{@render content()}</button>
    {/if}
  {/snippet}
  {#snippet flyoutContent()}
    <ul class="bf-sidebar__flyout-list">
      {#each flyoutEntries as entry (entry.item.id)}
        <li>
          {#if entry.heading}
            <span class="bf-sidebar__flyout-heading" style:--bf-flyout-depth={entry.depth}>{#if typeof entry.item.label === 'string'}{entry.item.label}{:else}{@render entry.item.label()}{/if}</span>
          {:else if entry.item.href}
            <a class="bf-sidebar__flyout-item" class:bf-sidebar__flyout-item--active={activeId === entry.item.id} href={entry.item.disabled ? undefined : entry.item.href} target={entry.item.external ? '_blank' : undefined} rel={entry.item.external ? 'noopener noreferrer' : undefined} aria-current={activeId === entry.item.id ? 'page' : undefined} aria-disabled={entry.item.disabled || undefined} style:--bf-flyout-depth={entry.depth} onclick={(event) => selectFlyout(entry.item, event)}>{#if entry.item.icon}<Icon name={entry.item.icon} size="sm" />{/if}<span>{#if typeof entry.item.label === 'string'}{entry.item.label}{:else}{@render entry.item.label()}{/if}</span></a>
          {:else}
            <button type="button" class="bf-sidebar__flyout-item" class:bf-sidebar__flyout-item--active={activeId === entry.item.id} aria-current={activeId === entry.item.id ? 'page' : undefined} disabled={entry.item.disabled} style:--bf-flyout-depth={entry.depth} onclick={(event) => selectFlyout(entry.item, event)}>{#if entry.item.icon}<Icon name={entry.item.icon} size="sm" />{/if}<span>{#if typeof entry.item.label === 'string'}{entry.item.label}{:else}{@render entry.item.label()}{/if}</span></button>
          {/if}
        </li>
      {/each}
    </ul>
  {/snippet}
  {#if collapsed && hasChildren && !item.disabled}
    <Popover title={typeof item.label === 'string' ? item.label : undefined} content={flyoutContent} placement="right" trigger="hover">{@render entry()}</Popover>
  {:else if collapsed && collapsedTooltips && typeof item.label === 'string'}
    <Tooltip content={item.label} placement="right">{@render entry()}</Tooltip>
  {:else}{@render entry()}{/if}
  {#if hasChildren && expanded && !collapsed}
    <ul class="bf-sidebar__sublist">
      {#each item.items ?? [] as child (child.id)}
        <SidebarEntry item={child} depth={depth + 1} {activeId} {collapsed} {expandedIds} {collapsedTooltips} {classNames} {onSelect} {onToggle} />
      {/each}
    </ul>
  {/if}
</li>
