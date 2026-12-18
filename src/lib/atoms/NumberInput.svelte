<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Icon from './Icon.svelte';
  let { value = $bindable<number | ''>(''), min, max, step = 1, size = 'md', unit, controls = true, onValueChange, error = false, disabled = false, class: className = '', ...attributes }: Omit<HTMLInputAttributes, 'value' | 'size' | 'type' | 'min' | 'max' | 'step'> & { value?: number | ''; min?: number; max?: number; step?: number; size?: 'sm' | 'md' | 'lg'; unit?: string; controls?: boolean; onValueChange?: (value: number | '') => void; error?: boolean | string } = $props();
  function set(next: number | '') { if (next !== '') next = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, next)); value = next; onValueChange?.(next); }
  function stepBy(direction: number) { set((value === '' ? (min ?? 0) : value) + direction * step); }
</script>
<div class={`bf-input-shell bf-input-shell--${size} ${className}`} data-error={Boolean(error)} data-disabled={disabled}>
  <input {...attributes} type="number" {min} {max} {step} {disabled} value={value} class="bf-input" aria-label={attributes['aria-label'] ?? (attributes['aria-labelledby'] ? undefined : 'Number')} aria-invalid={Boolean(error)} oninput={(event) => { const raw = event.currentTarget.value; value = raw === '' ? '' : Number(raw); onValueChange?.(value); }} />
  {#if unit}<span class="bf-input-affix unit">{unit}</span>{/if}
  {#if controls}<span class="controls"><button type="button" class="bf-input-action" aria-label="Increase value" {disabled} onclick={() => stepBy(1)}><Icon name="ChevronUp" size={14} /></button><button type="button" class="bf-input-action" aria-label="Decrease value" {disabled} onclick={() => stepBy(-1)}><Icon name="ChevronDown" size={14} /></button></span>{/if}
</div>
<style>.controls { display: grid; }.controls button { width: 24px; height: 17px; }.unit { font-size: .75rem; font-weight: 600; }</style>
