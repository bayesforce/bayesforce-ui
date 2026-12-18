<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  let { value = $bindable(''), size = 'md', loading = false, onValueChange, onSearch, onEnter, onClear, error = false, disabled = false, placeholder = 'Search', class: className = '', ...attributes }: Omit<HTMLInputAttributes, 'size' | 'value' | 'type'> & { value?: string; size?: 'sm' | 'md' | 'lg'; loading?: boolean; onValueChange?: (value: string) => void; onSearch?: (value: string) => void; onEnter?: (value: string) => void; onClear?: () => void; error?: boolean | string } = $props();
  function clear() { value = ''; onValueChange?.(''); onClear?.(); }
</script>
<div class={`bf-input-shell bf-input-shell--${size} ${className}`} data-error={Boolean(error)} data-disabled={disabled}>
  <span class="bf-input-affix"><Icon name="Search" size={16} /></span>
  <input {...attributes} type="search" {placeholder} {disabled} bind:value class="bf-input" aria-invalid={Boolean(error)} oninput={(event) => onValueChange?.(event.currentTarget.value)} onkeydown={(event) => { if (event.key === 'Enter') { onSearch?.(value); onEnter?.(value); } else if (event.key === 'Escape' && value) clear(); }} />
  {#if loading}<span class="bf-input-affix loading"><Icon name="Loading" size={16} /></span>{:else if value && !disabled}<button type="button" class="bf-input-action" aria-label="Clear search" onclick={clear}><Icon name="Close" size={14} /></button>{/if}
</div>
<style>.loading { animation: bf-search-spin 1s linear infinite; }@keyframes bf-search-spin { to { transform: rotate(360deg); } }@media (prefers-reduced-motion: reduce) { .loading { animation-duration: 2s; } }</style>
