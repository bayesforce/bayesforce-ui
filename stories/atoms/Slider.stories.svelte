<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Slider from '../../src/lib/atoms/Slider.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Slider', component: Slider });
</script>

<Story name="Playground" args={{ value: 45, min: 0, max: 100, step: 5 }} />
<Story name="Range and marks" asChild><div class="examples"><Slider value={[20, 80]} range /><Slider value={50} marks={{ 0: '0', 50: '50', 100: '100' }} /><Slider value={35} vertical /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
