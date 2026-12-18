<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Radio from '../../src/lib/atoms/Radio.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Radio', component: Radio });
</script>

<Story name="Playground" args={{ label: 'Option A', name: 'playground' }} />
<Story name="Group" asChild><div class="examples"><Radio name="plan" value="starter" label="Starter" checked /><Radio name="plan" value="team" label="Team" /><Radio name="plan" value="enterprise" label="Enterprise" disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
