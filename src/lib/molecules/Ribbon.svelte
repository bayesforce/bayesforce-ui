<script lang="ts">
  import Icon from "../atoms/Icon.svelte";
  import type { IconName } from "../atoms/iconCatalogue.js";
  export type RibbonAction = {
    id: string;
    label: string;
    icon?: IconName;
    disabled?: boolean;
    active?: boolean;
    shortcut?: string;
    badge?: string;
    variant?: "default" | "primary" | "quiet" | "danger";
    onClick?: () => void;
  };
  export type RibbonGroup = {
    id: string;
    label?: string;
    actions: RibbonAction[];
  };
  export type RibbonTab = {
    id: string;
    label: string;
    disabled?: boolean;
    badge?: string | number;
    groups: RibbonGroup[];
  };
  let {
    tabs = [],
    activeTabId = $bindable(""),
    collapsed = $bindable(false),
    collapsible = true,
    density = "normal",
    onTabChange,
    onActionClick,
    onCollapseChange,
    class: className = "",
  }: {
    tabs?: RibbonTab[];
    activeTabId?: string;
    collapsed?: boolean;
    collapsible?: boolean;
    density?: "compact" | "normal" | "comfortable";
    onTabChange?: (id: string) => void;
    onActionClick?: (action: RibbonAction) => void;
    onCollapseChange?: (collapsed: boolean) => void;
    class?: string;
  } = $props();
  let current = $derived(
    tabs.find((tab) => tab.id === activeTabId && !tab.disabled) ??
      tabs.find((tab) => !tab.disabled),
  );
  let id = $props.id();
  function select(tab: RibbonTab) {
    if (tab.disabled) return;
    activeTabId = tab.id;
    onTabChange?.(tab.id);
    if (collapsed) fold(false);
  }
  function fold(next: boolean) {
    collapsed = next;
    onCollapseChange?.(next);
  }
  function keys(e: KeyboardEvent) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    const enabled = tabs.filter((t) => !t.disabled);
    const index = enabled.findIndex((t) => t.id === current?.id);
    if (!enabled.length) return;
    e.preventDefault();
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? enabled.length - 1
          : (index + (e.key === "ArrowRight" ? 1 : -1) + enabled.length) %
            enabled.length;
    const nextTab = enabled[next];
    select(nextTab);
    [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>("[role=tab]")]
      .find((button) => button.id === `${id}-${nextTab.id}`)?.focus();
  }
  function action(item: RibbonAction) {
    if (item.disabled) return;
    item.onClick?.();
    onActionClick?.(item);
  }
</script>

<div class={`bf-ribbon bf-ribbon--${density} ${className}`}>
  <div class="bf-ribbon__top">
    <div
      role="tablist"
      aria-label="Toolbar sections"
      tabindex="-1"
      onkeydown={keys}
    >
      {#each tabs as tab (tab.id)}<button
          type="button"
          role="tab"
          id={`${id}-${tab.id}`}
          aria-selected={current?.id === tab.id}
          aria-controls={!collapsed && current?.id === tab.id ? `${id}-panel` : undefined}
          disabled={tab.disabled}
          tabindex={current?.id === tab.id ? 0 : -1}
          onclick={() => select(tab)}
          >{tab.label}{#if tab.badge}<small>{tab.badge}</small>{/if}</button
        >{/each}
    </div>
    {#if collapsible}<button
        type="button"
        class="bf-ribbon__collapse"
        aria-label={collapsed ? "Expand toolbar" : "Collapse toolbar"}
        aria-expanded={!collapsed}
        onclick={() => fold(!collapsed)}
        ><Icon name={collapsed ? "ArrowDown" : "ArrowUp"} size="sm" /></button
      >{/if}
  </div>
  {#if !collapsed && current}<div
      class="bf-ribbon__groups"
      role="tabpanel"
      id={`${id}-panel`}
      aria-labelledby={`${id}-${current.id}`}
    >
      {#each current.groups as group (group.id)}<div class="bf-ribbon__group">
          <div class="bf-ribbon__actions">
            {#each group.actions as item (item.id)}<button
                type="button"
                title={item.shortcut
                  ? `${item.label} (${item.shortcut})`
                  : item.label}
                aria-pressed={item.active}
                data-variant={item.variant ?? "default"}
                disabled={item.disabled}
                onclick={() => action(item)}
                >{#if item.icon}<Icon name={item.icon} size="sm" />{/if}<span
                  >{item.label}</span
                >{#if item.badge}<small>{item.badge}</small>{/if}</button
              >{/each}
          </div>
          {#if group.label}<small class="bf-ribbon__group-label"
              >{group.label}</small
            >{/if}
        </div>{/each}
    </div>{/if}
</div>
