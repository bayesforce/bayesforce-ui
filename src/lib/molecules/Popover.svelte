<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { floatingPosition, portal, triggerAction, type Placement } from './floating.js';
  let { title, content, children, trigger = 'click', placement = 'bottom', class: className = '' }: { title?: string; content?: string | Snippet; children: Snippet; trigger?: 'click' | 'hover'; placement?: Placement; class?: string } = $props();
  let open = $state(false);
  let anchor: HTMLElement;
  let panel = $state<HTMLElement>();
  let top = $state(0), left = $state(0), positioned = $state(false);
  let id = $props.id();
  let closeTimer: ReturnType<typeof setTimeout> | undefined;
  function close() { clearTimeout(closeTimer); open = false; positioned = false; }
  function scheduleClose() { clearTimeout(closeTimer); closeTimer = setTimeout(close, 140); }
  function show() { clearTimeout(closeTimer); open = true; }
  function reposition() { if (anchor && panel) { const position = floatingPosition(anchor, panel, placement, 8, 'start'); top = position.top; left = position.left; positioned = true; } }
  $effect(() => {
    const child = anchor?.firstElementChild;
    if (child) {
      child.setAttribute('aria-expanded', String(open));
      if (open) child.setAttribute('aria-controls', id); else child.removeAttribute('aria-controls');
    }
  });
  $effect(() => {
    if (!open) return;
    tick().then(reposition);
    const outside = (event: PointerEvent) => { if (!anchor?.contains(event.target as Node) && !panel?.contains(event.target as Node)) close(); };
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') { close(); anchor?.querySelector<HTMLElement>('button,a,[tabindex]')?.focus(); } };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', key); window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true); };
  });
</script>

<div class={`bf-floating-trigger ${className}`} bind:this={anchor} use:triggerAction={{ click: trigger === 'click' ? () => open = !open : undefined, enter: trigger === 'hover' ? show : undefined, leave: trigger === 'hover' ? scheduleClose : undefined, focus: trigger === 'hover' ? show : undefined, blur: trigger === 'hover' ? scheduleClose : undefined }}>
  {@render children()}
</div>
{#if open}
  <div id={id} bind:this={panel} use:portal class="bf-floating-panel bf-popover" role="dialog" tabindex="-1" aria-label={title ?? 'Popover'} onpointerenter={() => clearTimeout(closeTimer)} onpointerleave={trigger === 'hover' ? scheduleClose : undefined} onfocusin={() => clearTimeout(closeTimer)} onfocusout={trigger === 'hover' ? scheduleClose : undefined} style:top={`${top}px`} style:left={`${left}px`} style:visibility={positioned ? 'visible' : 'hidden'}>
    {#if title}<strong class="bf-floating-panel__title">{title}</strong>{/if}
    <div class="bf-floating-panel__content">{#if typeof content === 'string'}{content}{:else if content}{@render content()}{/if}</div>
  </div>
{/if}
