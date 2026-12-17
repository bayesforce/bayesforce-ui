<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';

  export type CountDownFormat = 'hh:mm:ss' | 'mm:ss' | 'dd:hh:mm:ss';
  export type CountDownVariant = 'default' | 'warning' | 'danger' | 'pill';
  type Slots = { root?: string; icon?: string; label?: string; digits?: string };

  let {
    target,
    withIcon = true,
    label,
    format = 'hh:mm:ss',
    onFinish,
    variant = 'default',
    size = 'md',
    class: className = '',
    classNames = {},
    ...attributes
  }: HTMLAttributes<HTMLDivElement> & {
    /** Seconds from mount, or an absolute Date/ISO timestamp. */
    target: number | Date | string;
    withIcon?: boolean;
    label?: string;
    format?: CountDownFormat;
    onFinish?: () => void;
    variant?: CountDownVariant;
    size?: 'sm' | 'md' | 'lg';
    classNames?: Slots;
  } = $props();

  function initialSeconds(value: number | Date | string) {
    if (typeof value === 'number') return Math.max(0, Math.ceil(value));
    const timestamp = value instanceof Date ? value.getTime() : Date.parse(value);
    return Number.isFinite(timestamp) ? Math.max(0, Math.ceil((timestamp - Date.now()) / 1000)) : 0;
  }

  let secondsLeft = $state<number>();
  let currentSeconds = $derived(secondsLeft ?? initialSeconds(target));
  let activeVariant = $derived(currentSeconds > 0 && currentSeconds <= 60 && variant !== 'pill' ? 'danger' : variant);
  let display = $derived.by(() => {
    const pad = (value: number) => String(value).padStart(2, '0');
    const days = Math.floor(currentSeconds / 86400);
    const hours = Math.floor(currentSeconds / 3600);
    const minutes = Math.floor(currentSeconds / 60);
    if (format === 'dd:hh:mm:ss') return `${days}d ${pad(hours % 24)}:${pad(minutes % 60)}:${pad(currentSeconds % 60)}`;
    if (format === 'mm:ss') return `${pad(minutes)}:${pad(currentSeconds % 60)}`;
    return `${pad(hours)}:${pad(minutes % 60)}:${pad(currentSeconds % 60)}`;
  });

  // Deadline-based updates stay accurate when a tab is backgrounded or timers are delayed.
  $effect(() => {
    const value = target;
    const deadline = typeof value === 'number' ? Date.now() + Math.max(0, value) * 1000 : value instanceof Date ? value.getTime() : Date.parse(value);
    let finished = false;
    let interval: ReturnType<typeof setInterval>;
    function update() {
      const remaining = Number.isFinite(deadline) ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : 0;
      secondsLeft = remaining;
      if (remaining === 0 && !finished) {
        finished = true;
        clearInterval(interval);
        onFinish?.();
      }
    }
    interval = setInterval(update, 250);
    update();
    return () => clearInterval(interval);
  });
</script>

<div {...attributes} role="timer" aria-live="off" class={`bf-countdown bf-countdown--${size} bf-countdown--${activeVariant} ${className} ${classNames.root ?? ''}`}>
  {#if withIcon}<span class={classNames.icon ?? ''}><Icon name="Clock" size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} /></span>{/if}
  {#if label}<span class={`bf-countdown-label ${classNames.label ?? ''}`}>{label}</span>{/if}
  <span class={`bf-countdown-digits ${classNames.digits ?? ''}`}>{display}</span>
</div>

<style>
  .bf-countdown { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--bf-graphite, #202124); font-family: var(--bf-font-body, sans-serif); font-weight: 700; white-space: nowrap; }
  .bf-countdown--sm { font-size: 0.78rem; }
  .bf-countdown--md { font-size: 0.9rem; }
  .bf-countdown--lg { font-size: 1.12rem; }
  .bf-countdown--warning { color: #946b32; }
  .bf-countdown--danger { color: #ad4b52; }
  .bf-countdown--pill { padding: 0.35rem 0.7rem; border: 1px solid #e1e4e1; border-radius: 999px; background: #f6f7f6; }
  .bf-countdown-label { color: #68706b; font-size: 0.8em; font-weight: 500; }
  .bf-countdown-digits { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-variant-numeric: tabular-nums; }
</style>
