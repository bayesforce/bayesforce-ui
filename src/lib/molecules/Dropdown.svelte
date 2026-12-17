<script lang="ts">
  import type { Snippet } from 'svelte';
  import DropdownMenu from './DropdownMenu.svelte';
  import { triggerAction } from './floating.js';
  import type { DropdownAnchor, DropdownClassNames, DropdownMenuItem, DropdownPlacement, DropdownTrigger } from './dropdown.js';

  let {
    items,
    children,
    trigger = 'click',
    placement = 'bottomLeft',
    arrow = false,
    selectable = false,
    selectedKeys = [],
    menuHeader,
    menuFooter,
    truncate = true,
    open = $bindable(false),
    onOpenChange,
    onSelect,
    closeOnSelect = true,
    disabled = false,
    menuStyle,
    class: className = '',
    classNames = {}
  }: {
    items: DropdownMenuItem[];
    children: Snippet;
    trigger?: DropdownTrigger;
    placement?: DropdownPlacement;
    arrow?: boolean;
    selectable?: boolean;
    selectedKeys?: (string | number)[];
    menuHeader?: string | Snippet;
    menuFooter?: string | Snippet;
    truncate?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (item: DropdownMenuItem) => void;
    closeOnSelect?: boolean;
    disabled?: boolean;
    menuStyle?: string;
    class?: string;
    classNames?: DropdownClassNames;
  } = $props();

  let triggerNode = $state<HTMLElement>();
  let contextAnchor = $state<DropdownAnchor>();
  let focusOnOpen = $state(false);
  let id = $props.id();
  const panels = new Set<HTMLElement>();
  let hoverTimer: ReturnType<typeof setTimeout> | undefined;

  function registerPanel(panel: HTMLElement) {
    panels.add(panel);
    return () => panels.delete(panel);
  }

  function setOpen(next: boolean, keyboard = false) {
    if (disabled || open === next) return;
    clearTimeout(hoverTimer);
    open = next;
    focusOnOpen = keyboard;
    onOpenChange?.(next);
  }

  function close() { setOpen(false); }
  function scheduleClose() {
    if (trigger !== 'hover') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(close, 180);
  }
  function keepOpen() { clearTimeout(hoverTimer); }

  function choose(item: DropdownMenuItem) {
    onSelect?.(item);
    if (closeOnSelect) close();
  }

  function triggerKey(event: KeyboardEvent) {
    if (disabled) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      setOpen(true, true);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    }
  }

  function contextMenu(event: MouseEvent) {
    if (disabled || trigger !== 'contextMenu' || !triggerNode) return;
    event.preventDefault();
    const rect = triggerNode.getBoundingClientRect();
    const x = event.clientX || rect.left;
    const y = event.clientY || rect.bottom;
    contextAnchor = { getBoundingClientRect: () => new DOMRect(x, y, 0, 0) };
    setOpen(true);
  }

  function targetIsInside(target: Node) {
    if (triggerNode?.contains(target)) return true;
    for (const panel of panels) if (panel.contains(target)) return true;
    return false;
  }

  $effect(() => {
    const child = triggerNode?.firstElementChild;
    if (!child) return;
    child.setAttribute('aria-haspopup', 'menu');
    child.setAttribute('aria-expanded', String(open));
    if (open) child.setAttribute('aria-controls', id); else child.removeAttribute('aria-controls');
    if (disabled) child.setAttribute('aria-disabled', 'true'); else child.removeAttribute('aria-disabled');
  });

  $effect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!targetIsInside(event.target as Node)) close();
    };
    const focus = (event: FocusEvent) => {
      if (!targetIsInside(event.target as Node)) close();
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        triggerNode?.querySelector<HTMLElement>('button,a,[tabindex]')?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', focus);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('keydown', key);
    };
  });
</script>

<div
  class={`bf-dropdown__trigger ${className} ${classNames.root ?? ''}`}
  bind:this={triggerNode}
  use:triggerAction={{
    click: () => { if (trigger === 'click') setOpen(!open); },
    contextmenu: contextMenu,
    keydown: triggerKey,
    enter: () => { if (trigger === 'hover') { keepOpen(); setOpen(true); } },
    leave: scheduleClose,
    focus: () => { if (trigger === 'hover') { keepOpen(); setOpen(true); } },
    blur: scheduleClose
  }}
>
  {@render children()}
</div>
{#if open && !disabled}
  <DropdownMenu
    {items}
    anchor={trigger === 'contextMenu' ? contextAnchor ?? triggerNode : triggerNode}
    {placement}
    {arrow}
    {selectable}
    {selectedKeys}
    {menuHeader}
    {menuFooter}
    {truncate}
    {classNames}
    {menuStyle}
    {focusOnOpen}
    onSelect={choose}
    onClose={close}
    {registerPanel}
    onPointerEnter={keepOpen}
    onPointerLeave={scheduleClose}
  />
{/if}
