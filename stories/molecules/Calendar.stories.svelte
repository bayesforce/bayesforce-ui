<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Calendar from '../../src/lib/molecules/Calendar.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Calendar', component: Calendar });
</script>
<script lang="ts">
  let selected = $state<Date | [Date | null, Date | null] | null>(null);
  let range = $state<Date | [Date | null, Date | null] | null>([null, null]);
  const today = new Date();
  const events = [{ date: today, title: 'Design review', color: '#5b7d68' }, { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3), title: 'Launch planning', color: '#6f7d9b' }];
</script>
<Story name="Single date and events" asChild><div class="sample"><Calendar bind:value={selected} {events} /><p>Selected: {selected instanceof Date ? selected.toDateString() : 'none'}</p></div></Story>
<Story name="Two month range" asChild><div class="sample"><Calendar range amountOfMonths={2} bind:value={range} /><p>Select a start and end date.</p></div></Story>
<style>.sample{display:grid;gap:12px;justify-items:start;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
