<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import type { SelectSize } from './selectTypes.js';

  export type TimePreset = { label: string; value: string };
  let { defaultValue = '', value = $bindable(defaultValue), onValueChange, format = '12h', minuteStep = 5, presets = [], placeholder, clearable = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    defaultValue?: string; value?: string; onValueChange?: (value: string) => void; format?: '12h' | '24h'; minuteStep?: number; presets?: TimePreset[];
    placeholder?: string; clearable?: boolean; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let open = $state(false);
  let hour = $state(''), minute = $state(''), period = $state<'AM' | 'PM'>('AM');
  let popupId = $props.id();
  let step = $derived(Math.max(1, Math.min(60, Math.floor(minuteStep) || 1)));
  let hours = $derived(Array.from({ length: format === '12h' ? 12 : 24 }, (_, index) => String(format === '12h' ? index + 1 : index).padStart(2, '0')));
  let minutes = $derived([...new Set([...Array.from({ length: Math.ceil(60 / step) }, (_, index) => String(index * step).padStart(2, '0')), ...(minute ? [minute] : [])])].sort());
  function parseCurrent() {
    const match = /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i.exec(value);
    if (!match) { hour = ''; minute = ''; period = 'AM'; return; }
    hour = match[1].padStart(2, '0'); minute = match[2]; period = (match[3]?.toUpperCase() === 'PM' ? 'PM' : 'AM');
  }
  function close() { open = false; }
  function toggle() { if (disabled) return; if (open) close(); else { parseCurrent(); open = true; } }
  function commit(h = hour, m = minute, p = period) { if (!h || !m) return; const next = format === '12h' ? `${h}:${m} ${p}` : `${h}:${m}`; value = next; onValueChange?.(next); }
  function choosePreset(preset: TimePreset) { value = preset.value; onValueChange?.(value); close(); }
  function setNow() {
    const now = new Date(); let h = now.getHours(); let m = Math.round(now.getMinutes() / step) * step;
    if (m >= 60) { m = 0; h = (h + 1) % 24; }
    period = h >= 12 ? 'PM' : 'AM'; hour = String(format === '12h' ? h % 12 || 12 : h).padStart(2, '0'); minute = String(m).padStart(2, '0');
    commit(); close();
  }
  function move(event: KeyboardEvent) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const buttons = [...(event.currentTarget as HTMLElement).parentElement?.querySelectorAll<HTMLButtonElement>('button') ?? []];
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    buttons[(index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus();
  }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger display={value} placeholder={placeholder ?? (format === '12h' ? 'hh:mm AM/PM' : 'HH:mm')} prefixIcon="Clock" {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} popupRole="dialog" onToggle={toggle} onClear={() => { value = ''; onValueChange?.(''); }} onkeydown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); parseCurrent(); open = true; } }} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} role="dialog" ariaLabel="Choose a time" autoFocus onClose={close} class="bf-timeinput-overlay">
      {#if presets.length}<div class="bf-timeinput__presets">{#each presets as preset (preset.value)}<button type="button" onclick={() => choosePreset(preset)}>{preset.label}</button>{/each}</div>{/if}
      <div class="bf-timeinput__columns">
        <div class="bf-timeinput__column"><strong>Hours</strong><div role="group" aria-label="Hours">{#each hours as item}<button type="button" class:bf-timeinput__active={hour === item} aria-pressed={hour === item} onkeydown={move} onclick={() => { hour = item; commit(); }}>{item}</button>{/each}</div></div>
        <div class="bf-timeinput__column"><strong>Minutes</strong><div role="group" aria-label="Minutes">{#each minutes as item}<button type="button" class:bf-timeinput__active={minute === item} aria-pressed={minute === item} onkeydown={move} onclick={() => { minute = item; commit(); }}>{item}</button>{/each}</div></div>
        {#if format === '12h'}<div class="bf-timeinput__column"><strong>Period</strong><div role="group" aria-label="Period">{#each ['AM', 'PM'] as item}<button type="button" class:bf-timeinput__active={period === item} aria-pressed={period === item} onkeydown={move} onclick={() => { period = item as 'AM' | 'PM'; commit(); }}>{item}</button>{/each}</div></div>{/if}
      </div>
      <div class="bf-timeinput__footer"><button type="button" onclick={setNow}>Now</button><button type="button" onclick={close}>Done</button></div>
    </SelectOverlay>
  {/if}
</div>
