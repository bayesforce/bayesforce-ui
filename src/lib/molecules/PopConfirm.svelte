<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import Button from '../atoms/Button.svelte';
  import { floatingPosition, portal, triggerAction, type Placement } from './floating.js';
  let { title, description, children, okText = 'Confirm', cancelText = 'Cancel', severity = 'info', placement = 'bottom', onConfirm, onCancel, class: className = '' }: { title: string; description?: string; children: Snippet; okText?: string; cancelText?: string; severity?: 'danger' | 'warning' | 'info'; placement?: Placement; onConfirm?: () => void; onCancel?: () => void; class?: string } = $props();
  let open = $state(false);
  let anchor: HTMLElement;
  let panel = $state<HTMLElement>();
  let top = $state(0), left = $state(0), positioned = $state(false);
  let id = $props.id();
  function close() { open = false; positioned = false; }
  function cancel() { close(); onCancel?.(); anchor?.querySelector<HTMLElement>('button,a,[tabindex]')?.focus(); }
  function confirm() { close(); onConfirm?.(); anchor?.querySelector<HTMLElement>('button,a,[tabindex]')?.focus(); }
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
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') cancel(); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', key); window.removeEventListener('resize', reposition); window.removeEventListener('scroll', reposition, true); };
  });
</script>

<div class={`bf-floating-trigger ${className}`} bind:this={anchor} use:triggerAction={{ click: () => open = !open }}>
  {@render children()}
</div>
{#if open}
  <div id={id} bind:this={panel} use:portal class="bf-floating-panel bf-popconfirm" role="dialog" tabindex="-1" aria-label={title} style:top={`${top}px`} style:left={`${left}px`} style:visibility={positioned ? 'visible' : 'hidden'}>
    <strong class="bf-floating-panel__title">{title}</strong>
    {#if description}<p class="bf-popconfirm__description">{description}</p>{/if}
    <div class="bf-popconfirm__actions"><Button variant="text" size="sm" onclick={cancel}>{cancelText}</Button><Button variant={severity === 'danger' ? 'danger' : severity === 'warning' ? 'outline' : 'primary'} size="sm" onclick={confirm}>{okText}</Button></div>
  </div>
{/if}
