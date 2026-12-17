<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  import type { IconName } from './iconCatalogue.js';
  let { value = $bindable(''), size = 'md', prefixIcon = 'Lock', showToggle = true, onValueChange, onEnter, error = false, disabled = false, class: className = '', ...attributes }: Omit<HTMLInputAttributes, 'size' | 'value' | 'type'> & { value?: string; size?: 'sm' | 'md' | 'lg'; prefixIcon?: IconName; showToggle?: boolean; onValueChange?: (value: string) => void; onEnter?: (value: string) => void; error?: boolean | string } = $props();
  let visible = $state(false);
</script>
<div class={`bf-input-shell bf-input-shell--${size} ${className}`} data-error={Boolean(error)} data-disabled={disabled}>
  {#if prefixIcon}<span class="bf-input-affix"><Icon name={prefixIcon} size={16} /></span>{/if}
  <input {...attributes} type={visible ? 'text' : 'password'} {disabled} bind:value class="bf-input" aria-invalid={Boolean(error)} oninput={(event) => onValueChange?.(event.currentTarget.value)} onkeydown={(event) => { if (event.key === 'Enter') onEnter?.(event.currentTarget.value); }} />
  {#if showToggle}<button type="button" class="bf-input-action" disabled={disabled} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onclick={() => visible = !visible}><Icon name={visible ? 'EyeOff' : 'Eye'} size={16} /></button>{/if}
</div>
