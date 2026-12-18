<script lang="ts">
  /** Compact time entry shared by TimeInput and DatePicker. Values stay as strings for both APIs. */
  let { value = '', format = '12h', minuteStep = 1, disabled = false, label = 'Time', onValueChange }: {
    value?: string;
    format?: '12h' | '24h';
    minuteStep?: number;
    disabled?: boolean;
    label?: string;
    onValueChange?: (value: string) => void;
  } = $props();

  let hour = $state('');
  let minute = $state('');
  let period = $state<'AM' | 'PM'>('AM');
  let minuteInput: HTMLInputElement;
  let step = $derived(Math.max(1, Math.min(60, Math.floor(minuteStep) || 1)));

  // Only external value changes reset the draft. Incomplete input stays visible while editing.
  $effect(() => {
    const match = /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i.exec(value);
    hour = match?.[1] ?? '';
    minute = match?.[2] ?? '';
    period = match?.[3]?.toUpperCase() === 'PM' ? 'PM' : 'AM';
  });

  function emit(nextHour = hour, nextMinute = minute, nextPeriod = period) {
    const h = Number(nextHour), m = Number(nextMinute);
    if (!nextHour || !nextMinute || !Number.isInteger(h) || !Number.isInteger(m) || m > 59 ||
      (format === '12h' ? h < 1 || h > 12 : h < 0 || h > 23)) return;
    onValueChange?.(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}${format === '12h' ? ` ${nextPeriod}` : ''}`);
  }

  function edit(event: Event, part: 'hour' | 'minute') {
    const input = event.currentTarget as HTMLInputElement;
    const next = input.value.replace(/\D/g, '').slice(0, 2);
    input.value = next;
    if (part === 'hour') hour = next;
    else minute = next;
    if (hour.length === 2 && minute.length === 2) emit();
    if (part === 'hour' && next.length === 2) { minuteInput?.focus(); minuteInput?.select(); }
  }

  function finish(part: 'hour' | 'minute') {
    if (part === 'hour' && hour) hour = hour.padStart(2, '0');
    if (part === 'minute' && minute) minute = minute.padStart(2, '0');
    if (hour && minute) emit();
  }

  function adjust(event: KeyboardEvent, part: 'hour' | 'minute') {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const delta = event.key === 'ArrowUp' ? 1 : -1;
    if (part === 'hour') {
      const minimum = format === '12h' ? 1 : 0;
      const maximum = format === '12h' ? 12 : 23;
      const current = hour === '' ? minimum : Number(hour);
      hour = String(current + delta > maximum ? minimum : current + delta < minimum ? maximum : current + delta).padStart(2, '0');
    } else {
      const current = minute === '' ? 0 : Number(minute);
      minute = String((current + delta * step + 60) % 60).padStart(2, '0');
    }
    emit();
  }
</script>

<div class="bf-time-fields" role="group" aria-label={label} class:bf-time-fields--disabled={disabled}>
  <div class="bf-time-fields__clock">
    <input type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder={format === '12h' ? 'hh' : 'HH'} aria-label={`${label} hour`} {disabled} value={hour} oninput={(event) => edit(event, 'hour')} onkeydown={(event) => adjust(event, 'hour')} onfocus={(event) => event.currentTarget.select()} onblur={() => finish('hour')} />
    <span aria-hidden="true">:</span>
    <input bind:this={minuteInput} type="text" inputmode="numeric" autocomplete="off" maxlength="2" placeholder="mm" aria-label={`${label} minute`} {disabled} value={minute} oninput={(event) => edit(event, 'minute')} onkeydown={(event) => adjust(event, 'minute')} onfocus={(event) => event.currentTarget.select()} onblur={() => finish('minute')} />
  </div>
  {#if format === '12h'}
    <div class="bf-time-fields__period" role="group" aria-label={`${label} period`}>
      <button type="button" class:bf-time-fields__period--active={period === 'AM'} aria-pressed={period === 'AM'} {disabled} onclick={() => { period = 'AM'; emit(); }}>AM</button>
      <button type="button" class:bf-time-fields__period--active={period === 'PM'} aria-pressed={period === 'PM'} {disabled} onclick={() => { period = 'PM'; emit(); }}>PM</button>
    </div>
  {/if}
</div>
