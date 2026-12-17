<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Switch from '../../src/lib/atoms/Switch.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Switch', component: Switch });
</script>

<Story name="Playground" args={{ label: 'Notifications', checked: true }} />
<Story name="Sizes and states" asChild><div class="examples"><Switch label="Small" size="sm" /><Switch label="Medium" checked /><Switch label="Large" size="lg" checked /><Switch label="Disabled" disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
