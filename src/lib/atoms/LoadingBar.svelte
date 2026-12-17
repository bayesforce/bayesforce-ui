<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  let { progress, height = 4, class: className = '', classNames = {}, 'aria-label': label = 'Loading progress', ...attributes }: Omit<HTMLAttributes<HTMLDivElement>, 'height'> & { progress?: number; height?: number; classNames?: { root?: string; fill?: string } } = $props();
  let amount = $derived(progress === undefined ? undefined : Math.min(100, Math.max(0, progress)));
</script>
<div {...attributes} class={`bf-loading-bar ${className} ${classNames.root ?? ''}`} style:height={`${height}px`} role="progressbar" aria-label={label} aria-valuemin={amount === undefined ? undefined : 0} aria-valuemax={amount === undefined ? undefined : 100} aria-valuenow={amount}>
  <span class={`bf-loading-bar-fill ${amount === undefined ? 'bf-loading-bar-fill--moving' : ''} ${classNames.fill ?? ''}`} style:width={amount === undefined ? undefined : `${amount}%`}></span>
</div>
