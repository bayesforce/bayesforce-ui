<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import BooleanInput from '../../src/lib/molecules/BooleanInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/BooleanInput', component: BooleanInput });
</script>

<Story name="Playground" args={{ label: 'Enable analytics', description: 'Choose whether to collect usage data.', value: true }} />
<Story name="Styles" asChild><div class="examples"><BooleanInput label="Segmented" value={true} /><BooleanInput label="Boxed" variant="boxed" value={false} /><BooleanInput label="Switch" variant="switch" value={true} /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
