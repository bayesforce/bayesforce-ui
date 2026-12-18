<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import Switch from '../atoms/Switch.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  export type BooleanOption = { label: string; value: boolean | string | number; icon?: IconName; disabled?: boolean };
  let { value = $bindable<boolean | string | number>(false), onValueChange, onChange, options = [{ label: 'No', value: false }, { label: 'Yes', value: true }], variant = 'segmented', size = 'md', label, description, disabled = false, readOnly = false, error = false, class: className = '' }: { value?: boolean | string | number; onValueChange?: (value: boolean | string | number) => void; onChange?: (value: boolean | string | number) => void; options?: BooleanOption[]; variant?: 'segmented' | 'boxed' | 'switch'; size?: 'sm' | 'md' | 'lg'; label?: string; description?: string; disabled?: boolean; readOnly?: boolean; error?: boolean | string; class?: string } = $props();
  function choose(next: boolean | string | number) { if (disabled || readOnly) return; value = next; onValueChange?.(next); onChange?.(next); }
</script>
<div class={`bf-boolean ${className}`} data-error={Boolean(error)}>
  {#if label}<div class="label">{label}</div>{/if}
  {#if description}<div class="description">{description}</div>{/if}
  {#if variant === 'switch' && typeof options[0]?.value === 'boolean' && typeof options[1]?.value === 'boolean'}
    <Switch checked={value === options[1].value} label={options[1].label} {size} disabled={disabled || readOnly} onCheckedChange={(checked) => choose(options[checked ? 1 : 0].value)} />
  {:else}
    <div class={`options options--${variant} options--${size}`} role="group" aria-label={label ?? 'Choice'}>
      {#each options as option}<button type="button" disabled={disabled || readOnly || option.disabled} aria-pressed={value === option.value} onclick={() => choose(option.value)}>{#if option.icon}<Icon name={option.icon} size={16} />{/if}{option.label}</button>{/each}
    </div>
  {/if}
</div>
<style>.bf-boolean { display: grid; gap: .4rem; color: #303832; font-family: var(--bf-font-body,sans-serif); }.label { font-size: .85rem; font-weight: 650; }.description { color:#536158; font-size: .75rem; }.options { display: inline-flex; width: fit-content; gap: .2rem; padding: .2rem; border: 1px solid #d9ded9; border-radius: 8px; background: #f5f6f5; }.options--boxed { gap: .5rem; padding: 0; border: 0; background: transparent; }.options button { display: inline-flex; align-items: center; gap: .35rem; min-height: 34px; padding: .4rem .8rem; border: 1px solid transparent; border-radius: 6px; background: transparent; color: #59645d; cursor: pointer; font: 600 .82rem var(--bf-font-body,sans-serif); }.options button[aria-pressed='true'] { border-color: #d2d9d3; background: white; color: #28302b; box-shadow: 0 1px 3px #0001; }.options--boxed button { border-color: #d9ded9; background: white; }.options--boxed button[aria-pressed='true'] { border-color: #303832; }.options--sm button { min-height: 30px; font-size: .75rem; }.options--lg button { min-height: 42px; font-size: .9rem; }.options button:disabled { opacity: .5; cursor: not-allowed; }.bf-boolean[data-error='true'] .options { border-color: #b7656a; }</style>
