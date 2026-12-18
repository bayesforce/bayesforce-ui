<script lang="ts">
  import { tick, untrack } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import { dateKey, dayNumber, initialCalendarDate, monthDays, sameDay, weekdays, type CalendarEvent, type DateValue } from './dateMath.js';
  export type { CalendarEvent, DateValue } from './dateMath.js';
  const accessibleDate = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  let { range = false, defaultValue = range ? [null, null] as [null, null] : null, value = $bindable<DateValue>(defaultValue), onValueChange, amountOfMonths = 1, events = [], minDate, maxDate, size = 'md', class: className = '' }: {
    range?: boolean; defaultValue?: DateValue; value?: DateValue; onValueChange?: (value: DateValue) => void; amountOfMonths?: 1 | 2;
    events?: CalendarEvent[]; minDate?: Date; maxDate?: Date; size?: 'sm' | 'md' | 'lg'; class?: string;
  } = $props();
  let root = $state<HTMLElement>();
  let view = $state<Date>(untrack(() => initialCalendarDate(value)));
  let today = new Date();
  let start = $derived(Array.isArray(value) ? value[0] : null);
  let end = $derived(Array.isArray(value) ? value[1] : null);
  function move(months: number) { view = new Date(view.getFullYear(), view.getMonth() + months, 1); }
  function allowed(date: Date) { return (!minDate || dayNumber(date) >= dayNumber(minDate)) && (!maxDate || dayNumber(date) <= dayNumber(maxDate)); }
  function choose(date: Date) {
    if (!allowed(date)) return;
    if (range) {
      const next: [Date | null, Date | null] = !start || end ? [date, null] : dayNumber(date) < dayNumber(start) ? [date, start] : [start, date];
      value = next;
    } else value = date;
    onValueChange?.(value);
  }
  function selectToday() { const date = new Date(); if (!allowed(date)) return; view = new Date(date.getFullYear(), date.getMonth(), 1); choose(date); }
  function dayKeydown(event: KeyboardEvent, date: Date) {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    let next: Date | undefined;
    if (event.key in offsets) next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + offsets[event.key]);
    else if (event.key === 'Home') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() - date.getDay());
    else if (event.key === 'End') next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 6 - date.getDay());
    else if (event.key === 'PageUp' || event.key === 'PageDown') {
      const month = date.getMonth() + (event.key === 'PageUp' ? -1 : 1);
      const last = new Date(date.getFullYear(), month + 1, 0).getDate();
      next = new Date(date.getFullYear(), month, Math.min(date.getDate(), last));
    }
    if (!next) return;
    event.preventDefault();
    if (!allowed(next)) return;
    const first = new Date(view.getFullYear(), view.getMonth(), 1).getTime();
    const afterLast = new Date(view.getFullYear(), view.getMonth() + amountOfMonths, 1).getTime();
    if (next.getTime() < first || next.getTime() >= afterLast) view = new Date(next.getFullYear(), next.getMonth(), 1);
    void tick().then(() => root?.querySelector<HTMLElement>(`.bf-calendar__day[data-date="${dateKey(next)}"]`)?.focus());
  }
  function eventsFor(date: Date) { return events.filter((event) => { const d = typeof event.date === 'string' ? /^\d{4}-\d{2}-\d{2}$/.test(event.date) ? new Date(Number(event.date.slice(0, 4)), Number(event.date.slice(5, 7)) - 1, Number(event.date.slice(8, 10))) : new Date(event.date) : event.date; return sameDay(d, date); }); }
</script>

<div bind:this={root} class={`bf-calendar bf-calendar--${size} ${className}`}>
  <div class="bf-calendar__toolbar"><button type="button" aria-label="Previous month" onclick={() => move(-1)}><Icon name="ChevronLeft" size="sm" /></button><button type="button" class="bf-calendar__today" onclick={selectToday} disabled={!allowed(today)}>Today</button><button type="button" aria-label="Next month" onclick={() => move(1)}><Icon name="ChevronRight" size="sm" /></button></div>
  <div class="bf-calendar__months">
    {#each Array.from({ length: amountOfMonths }, (_, index) => new Date(view.getFullYear(), view.getMonth() + index, 1)) as month (month.getTime())}
      <div class="bf-calendar__month">
        <h3>{new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(month)}</h3>
        <div class="bf-calendar__weekdays">{#each weekdays as day}<span>{day}</span>{/each}</div>
        <div class="bf-calendar__grid">
          {#each monthDays(month.getFullYear(), month.getMonth()) as date, index (date?.getTime() ?? `empty-${index}`)}
            {#if date}
              {@const marked = eventsFor(date)}
              <button type="button" class="bf-calendar__day" class:bf-calendar__day--selected={range ? sameDay(date, start) || sameDay(date, end) : sameDay(date, value instanceof Date ? value : null)} class:bf-calendar__day--range={!!start && !!end && dayNumber(date) > dayNumber(start) && dayNumber(date) < dayNumber(end)} class:bf-calendar__day--today={sameDay(date, today)} data-date={dateKey(date)} disabled={!allowed(date)} aria-label={accessibleDate.format(date)} aria-pressed={range ? sameDay(date, start) || sameDay(date, end) : sameDay(date, value instanceof Date ? value : null)} onclick={() => choose(date)} onkeydown={(event) => dayKeydown(event, date)}>
                <span>{date.getDate()}</span>{#if marked.length}<span class="bf-calendar__dots" aria-label={`${marked.length} events`}>{#each marked as event}<i style:background-color={event.color ?? '#69766c'} title={event.title}></i>{/each}</span>{/if}
              </button>
            {:else}<span aria-hidden="true"></span>{/if}
          {/each}
        </div>
      </div>
    {/each}
  </div>
</div>
