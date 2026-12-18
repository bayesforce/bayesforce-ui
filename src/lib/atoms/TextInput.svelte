<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  import type { IconName } from './iconCatalogue.js';
  let { value = $bindable(''), size = 'md', prefixIcon, suffixIcon, clearable = false, onClear, onValueChange, onEnter, error = false, disabled = false, class: className = '', classNames = {}, oninput, onkeydown, ...attributes }: Omit<HTMLInputAttributes, 'size' | 'value' | 'oninput' | 'onkeydown'> & { value?: string; size?: 'sm' | 'md' | 'lg'; prefixIcon?: IconName; suffixIcon?: IconName; clearable?: boolean; onClear?: () => void; onValueChange?: (value: string) => void; onEnter?: (value: string) => void; error?: boolean | string; classNames?: { root?: string; input?: string; prefix?: string; suffix?: string; clearButton?: string }; oninput?: (event: Event) => void; onkeydown?: (event: KeyboardEvent) => void } = $props();
  function clear() { value = ''; onValueChange?.(''); onClear?.(); }
</script>
<div class={`bf-input-shell bf-input-shell--${size} ${classNames.root ?? ''}`} data-error={Boolean(error)} data-disabled={disabled}>
  {#if prefixIcon}<span class={`bf-input-affix ${classNames.prefix ?? ''}`}><Icon name={prefixIcon} size={size === 'lg' ? 18 : 16} /></span>{/if}
  <input {...attributes} type="text" {disabled} bind:value class={`bf-input ${className} ${classNames.input ?? ''}`} aria-invalid={Boolean(error)} oninput={(event) => { onValueChange?.(event.currentTarget.value); oninput?.(event); }} onkeydown={(event) => { if (event.key === 'Enter') onEnter?.(event.currentTarget.value); onkeydown?.(event); }} />
  {#if clearable && value && !disabled}<button class={`bf-input-action ${classNames.clearButton ?? ''}`} type="button" aria-label="Clear text" onclick={clear}><Icon name="Close" size={14} /></button>
  {:else if suffixIcon}<span class={`bf-input-affix ${classNames.suffix ?? ''}`}><Icon name={suffixIcon} size={size === 'lg' ? 18 : 16} /></span>{/if}
</div>
