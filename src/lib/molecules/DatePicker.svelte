<script lang="ts">
  import Icon from '../atoms/Icon.svelte';
  import SelectTrigger from '../atoms/SelectTrigger.svelte';
  import Calendar from './Calendar.svelte';
  import SelectOverlay from './SelectOverlay.svelte';
  import TimeFields from './TimeFields.svelte';
  import { dateTimeLabel, type DateValue } from './dateMath.js';
  import type { SelectSize } from './selectTypes.js';

  let { range = false, withTime = false, defaultValue = range ? [null, null] as [null, null] : null, value = $bindable<DateValue>(defaultValue), onValueChange, placeholder, minDate, maxDate, clearable = true, disabled = false, error, label, helperText, size = 'md', class: className = '' }: {
    range?: boolean; withTime?: boolean; defaultValue?: DateValue; value?: DateValue; onValueChange?: (value: DateValue) => void;
    placeholder?: string; minDate?: Date; maxDate?: Date; clearable?: boolean; disabled?: boolean; error?: string | boolean; label?: string; helperText?: string; size?: SelectSize; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let open = $state(false);
  let popupId = $props.id();
  let display = $derived(Array.isArray(value) ? value[0] ? `${dateTimeLabel(value[0], withTime)}${value[1] ? ` – ${dateTimeLabel(value[1], withTime)}` : ' – …'}` : '' : value instanceof Date ? dateTimeLabel(value, withTime) : '');
  function close() { open = false; }
  function toggle() { if (disabled) return; open = !open; }
  function change(next: DateValue) {
    value = next;
    onValueChange?.(next);
    if (!withTime && (!range || Array.isArray(next) && !!next[1])) { close(); root?.querySelector<HTMLElement>('.bf-select-trigger__main')?.focus(); }
  }
  function clear() { value = range ? [null, null] : null; onValueChange?.(value); }
  function timeValue(date: Date | null | undefined) { return date ? `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}` : ''; }
  function updateTime(part: 0 | 1, text: string) {
    const match = /^(\d{2}):(\d{2})$/.exec(text);
    if (!match) return;
    const hours = Number(match[1]), minutes = Number(match[2]);
    if (hours > 23 || minutes > 59) return;
    if (Array.isArray(value)) {
      const next: [Date | null, Date | null] = [value[0] ? new Date(value[0]) : null, value[1] ? new Date(value[1]) : null];
      next[part]?.setHours(hours, minutes, 0, 0);
      value = next;
    } else if (value instanceof Date) { const next = new Date(value); next.setHours(hours, minutes, 0, 0); value = next; }
    onValueChange?.(value);
  }
</script>

<div bind:this={root} class={`bf-select-root ${className}`}>
  <SelectTrigger {display} placeholder={placeholder ?? (range ? 'Select date range' : withTime ? 'Select date and time' : 'Select date')} prefixIcon="Calendar" {label} {error} {helperText} {size} {disabled} {clearable} {open} {popupId} popupRole="dialog" onToggle={toggle} onClear={clear} onkeydown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); open = true; } }} />
  {#if open && !disabled}
    <SelectOverlay anchor={root} id={popupId} role="dialog" ariaLabel="Choose a date" autoFocus onClose={close} class={`bf-datepicker-overlay ${range ? 'bf-datepicker-overlay--range' : 'bf-datepicker-overlay--single'}`}>
      <Calendar {range} {minDate} {maxDate} {value} onValueChange={change} amountOfMonths={range ? 2 : 1} size={size === 'lg' ? 'md' : size} />
      {#if withTime}
        <div class="bf-datepicker__time"><span class="bf-datepicker__time-heading"><Icon name="Clock" size="sm" /> Time</span>
          {#if Array.isArray(value)}
            <div class="bf-datepicker__time-slot"><span>Start</span><TimeFields value={timeValue(value[0])} format="24h" disabled={!value[0]} label="Start time" onValueChange={(next) => updateTime(0, next)} /></div>
            <div class="bf-datepicker__time-slot"><span>End</span><TimeFields value={timeValue(value[1])} format="24h" disabled={!value[1]} label="End time" onValueChange={(next) => updateTime(1, next)} /></div>
          {:else}<TimeFields value={timeValue(value instanceof Date ? value : null)} format="24h" disabled={!value} label="Time" onValueChange={(next) => updateTime(0, next)} />{/if}
        </div>
        <div class="bf-datepicker__footer"><button type="button" onclick={close}>Done</button></div>
      {/if}
    </SelectOverlay>
  {/if}
</div>
