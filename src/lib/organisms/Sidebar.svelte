<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import SidebarEntry from './SidebarItem.svelte';
  import { activeAncestors, sidebarGroups, type SidebarClassNames, type SidebarGroup, type SidebarItem, type SidebarVariant } from './sidebar.js';

  let { items, defaultActiveId = '', activeId = $bindable(defaultActiveId), onSelect, defaultCollapsed = false, collapsed = $bindable(defaultCollapsed), onCollapseChange, collapsible = true, collapsedTooltips = true, preserveCollapsedLayout = true, variant = 'default', width = 256, collapsedWidth = 68, header, footer, class: className = '', classNames = {}, ariaLabel = 'Primary navigation' }: {
    items: SidebarGroup[] | SidebarItem[]; defaultActiveId?: string; activeId?: string; onSelect?: (id: string, item: SidebarItem) => void;
    defaultCollapsed?: boolean; collapsed?: boolean; onCollapseChange?: (collapsed: boolean) => void; collapsible?: boolean; collapsedTooltips?: boolean;
    preserveCollapsedLayout?: boolean; variant?: SidebarVariant; width?: number | string; collapsedWidth?: number | string;
    header?: Snippet<[boolean]>; footer?: Snippet<[boolean]>; class?: string; classNames?: SidebarClassNames; ariaLabel?: string;
  } = $props();
  let groups = $derived(sidebarGroups(items));
  // Expansion is initialized from the active route, then remains user controlled.
  function initialExpandedIds() { return activeAncestors(sidebarGroups(items), activeId); }
  let expandedIds = $state<string[]>(initialExpandedIds());
  let lastActiveId = $state(activeId);
  $effect(() => {
    if (activeId === lastActiveId) return;
    expandedIds = [...new Set([...expandedIds, ...activeAncestors(groups, activeId)])];
    lastActiveId = activeId;
  });
  let resolvedWidth = $derived(collapsed ? collapsedWidth : width);

  function select(item: SidebarItem) {
    activeId = item.id;
    onSelect?.(item.id, item);
  }
  function toggle(item: SidebarItem) {
    if (collapsed) {
      collapsed = false;
      onCollapseChange?.(false);
    }
    expandedIds = expandedIds.includes(item.id) ? expandedIds.filter((id) => id !== item.id) : [...expandedIds, item.id];
  }
  function toggleCollapsed() {
    collapsed = !collapsed;
    onCollapseChange?.(collapsed);
  }
</script>

<aside class={`bf-sidebar bf-sidebar--${variant} ${collapsed ? 'bf-sidebar--collapsed' : ''} ${preserveCollapsedLayout ? 'bf-sidebar--preserve' : ''} ${className} ${classNames.root ?? ''}`} style:width={typeof resolvedWidth === 'number' ? `${resolvedWidth}px` : resolvedWidth} aria-label={ariaLabel}>
  {#if header}<div class={`bf-sidebar__header ${classNames.header ?? ''}`}>{@render header(collapsed)}</div>{/if}
  <nav class={`bf-sidebar__content ${classNames.content ?? ''}`} aria-label={ariaLabel}>
    {#each groups as group, index (index)}
      <section class={`bf-sidebar__group ${classNames.group ?? ''}`}>
        {#if group.title}<h2 class={`bf-sidebar__group-label ${classNames.groupLabel ?? ''}`}>{group.title}</h2>{/if}
        <ul class="bf-sidebar__list">
          {#each group.items as item (item.id)}
            <SidebarEntry {item} {activeId} {collapsed} {expandedIds} {collapsedTooltips} {classNames} onSelect={select} onToggle={toggle} />
          {/each}
        </ul>
      </section>
    {/each}
  </nav>
  {#if footer}<div class={`bf-sidebar__footer ${classNames.footer ?? ''}`}>{@render footer(collapsed)}</div>{/if}
  {#if collapsible}<button type="button" class={`bf-sidebar__collapse ${classNames.collapseButton ?? ''}`} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onclick={toggleCollapsed}><Icon name="PanelLeft" size="sm" /><span class="bf-sidebar__collapse-label">{collapsed ? 'Expand' : 'Collapse'}</span></button>{/if}
</aside>
