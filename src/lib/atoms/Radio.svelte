<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  let { checked = $bindable(false), label, onCheckedChange, class: className = '', ...attributes }: Omit<HTMLInputAttributes, 'type' | 'checked'> & { checked?: boolean; label?: string; onCheckedChange?: (checked: boolean) => void } = $props();
</script>
<label class={`bf-choice ${className}`}><input {...attributes} type="radio" {checked} onchange={(event) => { checked = event.currentTarget.checked; onCheckedChange?.(checked); }} />{#if label}<span>{label}</span>{/if}</label>
