<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from './iconCatalogue.js';

  let { display, placeholder, children, label, prefixIcon, open = false, disabled = false, clearable = false, error, helperText, size = 'md', popupRole = 'listbox', popupId, onToggle, onClear, onkeydown, class: className = '' }: {
    display?: string; placeholder?: string; children?: Snippet; label?: string; prefixIcon?: IconName; open?: boolean; disabled?: boolean;
    clearable?: boolean; error?: string | boolean; helperText?: string; size?: 'sm' | 'md' | 'lg'; popupRole?: 'listbox' | 'dialog' | 'tree'; popupId?: string;
    onToggle?: () => void; onClear?: () => void; onkeydown?: (event: KeyboardEvent) => void; class?: string;
  } = $props();
  let id = $props.id();
  let messageId = `${id}-message`;
</script>

<div class={`bf-select-field ${className}`}>
  {#if label}<label id={`${id}-label`} class="bf-select-field__label" for={id}>{label}</label>{/if}
  <div class={`bf-select-trigger bf-select-trigger--${size}`} class:bf-select-trigger--open={open} class:bf-select-trigger--error={!!error}>
    <button id={id} type="button" role="combobox" class="bf-select-trigger__main" disabled={disabled} aria-labelledby={label ? `${id}-label` : undefined} aria-haspopup={popupRole} aria-expanded={open} aria-controls={open ? popupId : undefined} aria-invalid={!!error} aria-describedby={error && typeof error === 'string' || helperText ? messageId : undefined} onclick={onToggle} {onkeydown}>
      {#if prefixIcon}<Icon name={prefixIcon} size="sm" />{/if}
      <span class="bf-select-trigger__value" class:bf-select-trigger__value--placeholder={!display && !children}>
        {#if children}{@render children()}{:else}{display || placeholder}{/if}
      </span>
      <Icon name="ChevronDown" size="sm" class={open ? 'bf-select-trigger__chevron--open' : ''} />
    </button>
    {#if clearable && display && !disabled}<button type="button" class="bf-select-trigger__clear" aria-label="Clear selection" onclick={onClear}><Icon name="Close" size="xs" /></button>{/if}
  </div>
  {#if error && typeof error === 'string'}<p id={messageId} class="bf-select-field__error">{error}</p>{:else if helperText}<p id={messageId} class="bf-select-field__help">{helperText}</p>{/if}
</div>
