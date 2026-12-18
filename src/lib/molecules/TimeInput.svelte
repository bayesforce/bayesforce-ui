<script lang="ts">
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import TimeFields from './TimeFields.svelte';
  import type { SelectSize } from './selectTypes.js';

  export type TimePreset = { label: string; value: string };
  let { defaultValue = '', value = $bindable(defaultValue), onValueChange, format = '12h', minuteStep = 5, presets = [], placeholder, clearable = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    defaultValue?: string; value?: string; onValueChange?: (value: string) => void; format?: '12h' | '24h'; minuteStep?: number; presets?: TimePreset[];
    placeholder?: string; clearable?: boolean; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let open = $state(false);
  let popupId = $props.id();
  let step = $derived(Math.max(1, Math.min(60, Math.floor(minuteStep) || 1)));

  function close() { open = false; }
  function toggle() { if (!disabled) open = !open; }
  function commit(next: string) { value = next; onValueChange?.(next); }
  function choosePreset(preset: TimePreset) { commit(preset.value); close(); }
  function setNow() {
    const now = new Date();
    let h = now.getHours();
    let m = Math.round(now.getMinutes() / step) * step;
    if (m >= 60) { m = 0; h = (h + 1) % 24; }
    const hour = String(format === '12h' ? h % 12 || 12 : h).padStart(2, '0');
    commit(`${hour}:${String(m).padStart(2, '0')}${format === '12h' ? ` ${h >= 12 ? 'PM' : 'AM'}` : ''}`);
    close();
  }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger display={value} placeholder={placeholder ?? (format === '12h' ? 'hh:mm AM/PM' : 'HH:mm')} prefixIcon="Clock" {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} popupRole="dialog" onToggle={toggle} onClear={() => commit('')} onkeydown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); open = true; } }} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} role="dialog" ariaLabel="Choose a time" autoFocus onClose={close} class="bf-timeinput-overlay">
      {#if presets.length}<div class="bf-timeinput__presets">{#each presets as preset (preset.value)}<button type="button" onclick={() => choosePreset(preset)}>{preset.label}</button>{/each}</div>{/if}
      <div class="bf-timeinput__editor">
        <span class="bf-timeinput__caption">Set time</span>
        <TimeFields {value} {format} {minuteStep} label={label ?? 'Time'} onValueChange={commit} />
      </div>
      <div class="bf-timeinput__footer"><button type="button" onclick={setNow}>Now</button><button type="button" onclick={close}>Done</button></div>
    </SelectOverlay>
  {/if}
</div>
