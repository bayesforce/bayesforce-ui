<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  let { value = $bindable(''), error = false, showCount = false, onValueChange, class: className = '', ...attributes }: Omit<HTMLTextareaAttributes, 'value'> & { value?: string; error?: boolean | string; showCount?: boolean; onValueChange?: (value: string) => void } = $props();
</script>
<div><textarea {...attributes} bind:value class={`bf-textarea ${className}`} data-error={Boolean(error)} aria-invalid={Boolean(error)} oninput={(event) => onValueChange?.(event.currentTarget.value)}></textarea>{#if showCount}<div class="bf-field-counter">{value.length}{attributes.maxlength ? ` / ${attributes.maxlength}` : ''}</div>{/if}</div>
