<script lang="ts">
  import { onMount, tick, type Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import DropdownMenu from './DropdownMenu.svelte';
  import { portal } from './floating.js';
  import { dropdownPosition, type DropdownAnchor, type DropdownClassNames, type DropdownMenuItem, type DropdownPlacement } from './dropdown.js';

  let {
    items,
    anchor,
    placement,
    depth = 0,
    arrow = false,
    selectable = false,
    selectedKeys = [],
    truncate = true,
    focusOnOpen = false,
    menuHeader,
    menuFooter,
    classNames = {},
    menuStyle,
    onSelect,
    onClose,
    onBack,
    registerPanel,
    onPointerEnter,
    onPointerLeave
  }: {
    items: DropdownMenuItem[];
    anchor: DropdownAnchor;
    placement: DropdownPlacement;
    depth?: number;
    arrow?: boolean;
    selectable?: boolean;
    selectedKeys?: (string | number)[];
    truncate?: boolean;
    focusOnOpen?: boolean;
    menuHeader?: string | Snippet;
    menuFooter?: string | Snippet;
    classNames?: DropdownClassNames;
    menuStyle?: string;
    onSelect: (item: DropdownMenuItem) => void;
    onClose: () => void;
    onBack?: () => void;
    registerPanel: (panel: HTMLElement) => () => void;
    onPointerEnter?: () => void;
    onPointerLeave?: () => void;
  } = $props();

  let panel = $state<HTMLElement>();
  let activeIndex = $state(-1);
  let expandedIndex = $state(-1);
  let submenuAnchor = $state<HTMLElement>();
  let submenuFocus = $state(false);
  let top = $state(0);
  let left = $state(0);
  let arrowX = $state(18);
  let arrowY = $state(18);
  let actualPlacement = $state<DropdownPlacement>('bottomLeft');
  let positioned = $state(false);
  let typeBuffer = '';
  let typeTimer: ReturnType<typeof setTimeout> | undefined;

  const navigable = () => items.map((item, index) => ({ item, index }))
    .filter(({ item }) => item.type !== 'group' && item.type !== 'divider' && !item.disabled);

  function reposition() {
    if (!panel || !anchor) return;
    const result = dropdownPosition(anchor, panel, placement, depth ? 5 : 7);
    ({ top, left, arrowX, arrowY, placement: actualPlacement } = result);
    positioned = true;
  }

  function buttonAt(index: number) {
    return panel?.querySelector<HTMLButtonElement>(`[data-menu-index="${index}"]`);
  }

  async function focusItem(index: number) {
    activeIndex = index;
    await tick();
    buttonAt(index)?.focus();
  }

  function move(step: number) {
    const available = navigable();
    if (!available.length) return;
    const current = available.findIndex(({ index }) => index === activeIndex);
    const next = current < 0 ? (step > 0 ? 0 : available.length - 1) : (current + step + available.length) % available.length;
    void focusItem(available[next].index);
  }

  function expand(index: number, button: HTMLElement, focus: boolean) {
    if (!items[index]?.children?.length || items[index].disabled) return;
    activeIndex = index;
    submenuAnchor = button;
    submenuFocus = focus;
    expandedIndex = index;
  }

  function activate(index: number, button: HTMLElement, focus: boolean) {
    const item = items[index];
    if (!item || item.disabled || item.type === 'divider' || item.type === 'group') return;
    if (item.children?.length) { expand(index, button, focus); return; }
    item.onClick?.(item);
    onSelect(item);
  }

  function handleKey(event: KeyboardEvent) {
    // Only handle the current panel. A child submenu has its own keyboard handler.
    if (event.target instanceof Element && !panel?.contains(event.target)) return;
    const available = navigable();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      move(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const next = event.key === 'Home' ? available[0] : available.at(-1);
      if (next) void focusItem(next.index);
    } else if (event.key === 'ArrowRight') {
      const button = buttonAt(activeIndex);
      if (button && items[activeIndex]?.children?.length) { event.preventDefault(); expand(activeIndex, button, true); }
    } else if (event.key === 'ArrowLeft' && depth > 0) {
      event.preventDefault();
      onBack?.();
    } else if (event.key === 'Enter' || event.key === ' ') {
      const button = buttonAt(activeIndex);
      if (button) { event.preventDefault(); activate(activeIndex, button, true); }
    } else if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      // Search menu labels as the user types, then reset after a short pause.
      clearTimeout(typeTimer);
      typeBuffer += event.key.toLocaleLowerCase();
      typeTimer = setTimeout(() => typeBuffer = '', 550);
      const match = available.find(({ item }) => typeof item.label === 'string' && item.label.toLocaleLowerCase().startsWith(typeBuffer));
      if (match) void focusItem(match.index);
    }
  }

  onMount(() => {
    if (!panel) return;
    const unregister = registerPanel(panel);
    void tick().then(() => {
      reposition();
      if (focusOnOpen) {
        const first = navigable()[0];
        if (first) void focusItem(first.index);
      }
    });
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => {
      unregister();
      clearTimeout(typeTimer);
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  });
</script>

<div
  bind:this={panel}
  use:portal
  class={`bf-dropdown__overlay ${classNames.overlay ?? ''}`}
  class:bf-dropdown__overlay--submenu={depth > 0}
  role="menu"
  aria-label={depth ? 'Submenu' : 'Actions'}
  tabindex="-1"
  style:top={`${top}px`}
  style:left={`${left}px`}
  style:visibility={positioned ? 'visible' : 'hidden'}
  style={menuStyle}
  onkeydown={handleKey}
  onpointerenter={onPointerEnter}
  onpointerleave={onPointerLeave}
>
  {#if arrow && depth === 0}
    <span class={`bf-dropdown__arrow bf-dropdown__arrow--${actualPlacement}`} style={`--bf-arrow-x:${arrowX}px;--bf-arrow-y:${arrowY}px`} aria-hidden="true"></span>
  {/if}
  {#if menuHeader}
    <div class={`bf-dropdown__header ${classNames.header ?? ''}`}>
      {#if typeof menuHeader === 'string'}{menuHeader}{:else}{@render menuHeader()}{/if}
    </div>
  {/if}
  <ul class={`bf-dropdown__menu ${classNames.menu ?? ''}`} role="presentation">
    {#each items as item, index (item.key)}
      {#if item.divider && item.type !== 'divider'}<li class="bf-dropdown__divider" role="separator"></li>{/if}
      {#if item.type === 'divider'}
        <li class="bf-dropdown__divider" role="separator"></li>
      {:else if item.type === 'group'}
        <li class="bf-dropdown__group" role="presentation">{#if typeof item.label === 'string'}{item.label}{:else if item.label}{@render item.label()}{/if}</li>
      {:else}
        <li role="presentation">
          <button
            type="button"
            data-menu-index={index}
            class={`bf-dropdown__item ${classNames.item ?? ''}`}
            class:bf-dropdown__item--active={activeIndex === index || expandedIndex === index}
            class:bf-dropdown__item--danger={item.danger}
            class:bf-dropdown__item--selected={selectable && selectedKeys.includes(item.key)}
            disabled={item.disabled}
            role="menuitem"
            aria-haspopup={item.children?.length ? 'menu' : undefined}
            aria-expanded={item.children?.length ? expandedIndex === index : undefined}
            aria-disabled={item.disabled || undefined}
            tabindex={activeIndex === index ? 0 : -1}
            onclick={(event) => activate(index, event.currentTarget, false)}
            onfocus={() => activeIndex = index}
            onpointerenter={(event) => {
              activeIndex = index;
              if (item.children?.length) expand(index, event.currentTarget, false);
              else { expandedIndex = -1; submenuAnchor = undefined; }
            }}
          >
            {#if typeof item.icon === 'string'}<Icon name={item.icon} size="sm" />{:else if item.icon}{@render item.icon()}{/if}
            <span class="bf-dropdown__label" class:bf-dropdown__label--truncate={item.truncate ?? truncate}>{#if typeof item.label === 'string'}{item.label}{:else if item.label}{@render item.label()}{/if}</span>
            {#if item.shortcut}<kbd class="bf-dropdown__shortcut">{item.shortcut}</kbd>{/if}
            {#if selectable && selectedKeys.includes(item.key)}<Icon name="Check" size="sm" />{/if}
            {#if item.children?.length}<Icon name="ArrowRight" size="sm" />{/if}
          </button>
          {#if expandedIndex === index && submenuAnchor && item.children?.length}
            <DropdownMenu
              items={item.children}
              anchor={submenuAnchor}
              placement="rightTop"
              depth={depth + 1}
              {selectable}
              {selectedKeys}
              {truncate}
              {classNames}
              {onSelect}
              {onClose}
              {registerPanel}
              {onPointerEnter}
              {onPointerLeave}
              focusOnOpen={submenuFocus}
              onBack={() => { expandedIndex = -1; submenuAnchor = undefined; void focusItem(index); }}
            />
          {/if}
        </li>
      {/if}
    {/each}
  </ul>
  {#if menuFooter}
    <div class={`bf-dropdown__footer ${classNames.footer ?? ''}`}>
      {#if typeof menuFooter === 'string'}{menuFooter}{:else}{@render menuFooter()}{/if}
    </div>
  {/if}
</div>
