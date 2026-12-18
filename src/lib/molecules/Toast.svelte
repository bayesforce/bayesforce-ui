<script lang="ts">
  import { onDestroy } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  export type ToastItem = {
    id: string; title?: string; description: string;
    variant?: 'info' | 'success' | 'warning' | 'error' | 'danger';
    duration?: number | false; icon?: IconName;
    action?: { label: string; onClick: () => void };
  };
  let { items = $bindable<ToastItem[]>([]), onDismiss, position = 'bottom-right', class: className = '' }: {
    items?: ToastItem[]; onDismiss?: (id: string) => void;
    position?: 'bottom-right' | 'top-right' | 'bottom-left'; class?: string;
  } = $props();
  let timers = new Map<string, ReturnType<typeof setTimeout>>();
  function dismiss(id: string) {
    items = items.filter((item) => item.id !== id);
    clearTimeout(timers.get(id)); timers.delete(id);
    onDismiss?.(id);
  }
  $effect(() => {
    for (const item of items) if (item.duration && !timers.has(item.id)) timers.set(item.id, setTimeout(() => dismiss(item.id), item.duration as number));
    for (const id of timers.keys()) if (!items.some((item) => item.id === id)) { clearTimeout(timers.get(id)); timers.delete(id); }
  });
  onDestroy(() => { for (const timer of timers.values()) clearTimeout(timer); timers.clear(); });
  function iconFor(item: ToastItem): IconName {
    if (item.icon) return item.icon;
    return item.variant === 'success' ? 'CheckCircle' : item.variant === 'warning' ? 'AlertCircle' : item.variant === 'error' || item.variant === 'danger' ? 'Alert' : 'InfoCircle';
  }
</script>
<div class={`bf-toasts bf-toasts--${position} ${className}`} aria-live="polite" aria-relevant="additions text">
  {#each items as item (item.id)}<div class={`bf-toast bf-toast--${item.variant ?? 'info'}`} role={item.variant === 'error' || item.variant === 'danger' ? 'alert' : 'status'}>
    <span class="bf-toast__icon"><Icon name={iconFor(item)} size="sm" /></span>
    <div class="bf-toast__body">{#if item.title}<strong>{item.title}</strong>{/if}<p>{item.description}</p>{#if item.action}<button type="button" class="bf-toast__action" onclick={() => { item.action?.onClick(); dismiss(item.id); }}>{item.action.label}</button>{/if}</div>
    <button type="button" class="bf-toast__dismiss" aria-label={`Dismiss ${item.title ?? 'notification'}`} onclick={() => dismiss(item.id)}><Icon name="Close" size="sm" /></button>
  </div>{/each}
</div>
