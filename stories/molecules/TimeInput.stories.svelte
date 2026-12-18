<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TimeInput from '../../src/lib/molecules/TimeInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/TimeInput', component: TimeInput, argTypes: { format: { control: 'select', options: ['12h', '24h'] } } });
  const presets = [{ label: 'Morning', value: '09:00 AM' }, { label: 'Noon', value: '12:00 PM' }, { label: 'Evening', value: '06:00 PM' }];
</script>
<script lang="ts">let time = $state('09:30 AM');</script>
<Story name="Playground" args={{ label: 'Start time', format: '12h', minuteStep: 5, presets, defaultValue: '09:30 AM', clearable: true }} />
<Story name="Twenty four hour" asChild><div class="sample"><TimeInput label="Deployment time" format="24h" minuteStep={10} defaultValue="14:20" /></div></Story>
<Story name="Interactive" asChild><div class="sample"><TimeInput label="Meeting time" {presets} bind:value={time} /><p>{time || 'No time selected'}</p></div></Story>
<style>.sample{display:grid;gap:13px;width:290px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
