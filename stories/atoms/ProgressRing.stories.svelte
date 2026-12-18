<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ProgressRing from '../../src/lib/atoms/ProgressRing.svelte';
  const { Story } = defineMeta({ title: 'Atoms/ProgressRing', component: ProgressRing, argTypes: { value: { control: { type: 'range', min: 0, max: 100, step: 1 } }, size: { control: 'select', options: ['xs','sm','md','lg','xl'] } } });
</script>
<script lang="ts">
  import { onMount } from 'svelte';
  let progress = $state(10);
  onMount(() => { const timer = setInterval(() => progress = progress >= 100 ? 0 : progress + 5, 300); return () => clearInterval(timer); });
</script>
<Story name="Playground" args={{ value: 75, label: '75%', size: 'md' }} />
<Story name="Segments and live progress" asChild><div class="row"><ProgressRing size="lg" label="Storage" sections={[{ value: 40, color: '#3A453D', tooltip: 'Documents' },{ value: 25, color: '#779080', tooltip: 'Images' },{ value: 15, color: '#C2A371', tooltip: 'Other' }]} /><ProgressRing value={progress} label={`${progress}%`} size="lg" /></div></Story>
<style>.row { display: flex; align-items: center; gap: 2rem; padding: 1rem; }</style>
