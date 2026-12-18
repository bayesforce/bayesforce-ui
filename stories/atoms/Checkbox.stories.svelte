<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Checkbox from '../../src/lib/atoms/Checkbox.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Checkbox', component: Checkbox });
</script>

<Story name="Playground" args={{ label: 'Send me updates' }} />
<Story name="States" asChild><div class="examples"><Checkbox label="Unchecked" /><Checkbox label="Checked" checked /><Checkbox label="Partly selected" indeterminate /><Checkbox label="Unavailable" disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
