<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  let { checked = $bindable(false), label, indeterminate = false, fillVariant = 'solid', onCheckedChange, class: className = '', ...attributes }: Omit<HTMLInputAttributes, 'type' | 'checked'> & { checked?: boolean; label?: string; indeterminate?: boolean; fillVariant?: 'solid' | 'tick' | 'solid-block'; onCheckedChange?: (checked: boolean) => void } = $props();
  let input: HTMLInputElement;
  $effect(() => { if (input) input.indeterminate = indeterminate; });
</script>
<label class={`bf-choice bf-checkbox bf-checkbox--${fillVariant} ${className}`}><input bind:this={input} {...attributes} type="checkbox" bind:checked onchange={(event) => onCheckedChange?.(event.currentTarget.checked)} />{#if label}<span>{label}</span>{/if}</label>
