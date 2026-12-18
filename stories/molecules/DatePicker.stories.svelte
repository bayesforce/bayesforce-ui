<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import DatePicker from '../../src/lib/molecules/DatePicker.svelte';
  const { Story } = defineMeta({ title: 'Molecules/DatePicker', component: DatePicker });
</script>
<script lang="ts">let date = $state<Date | [Date | null, Date | null] | null>(null); let range = $state<Date | [Date | null, Date | null] | null>([null, null]); let timed = $state<Date | [Date | null, Date | null] | null>(null); let timedRange = $state<Date | [Date | null, Date | null] | null>([null, null]);</script>
<Story name="Single date" asChild><div class="sample"><DatePicker label="Review date" bind:value={date} clearable /><p>Choose a date from the calendar.</p></div></Story>
<Story name="Date range" asChild><div class="sample"><DatePicker label="Reporting period" range bind:value={range} /></div></Story>
<Story name="Date and time" asChild><div class="sample"><DatePicker label="Schedule meeting" withTime bind:value={timed} /></div></Story>
<Story name="Date range and time" asChild><div class="sample"><DatePicker label="Reporting window" range withTime bind:value={timedRange} /></div></Story>
<style>.sample{display:grid;gap:12px;width:310px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
