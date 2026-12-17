<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import NumberInput from '../../src/lib/atoms/NumberInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/NumberInput', component: NumberInput });
</script>

<Story name="Playground" args={{ value: 12, min: 0, max: 100, step: 1, unit: 'items' }} />
<Story name="States" asChild><div class="examples"><NumberInput value={5} /><NumberInput value={50} unit="%" /><NumberInput value={0} min={0} max={10} error /><NumberInput value={3} disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
