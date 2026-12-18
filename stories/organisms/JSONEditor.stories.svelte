<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import JSONEditor from '../../src/lib/organisms/JSONEditor.svelte';
  const { Story } = defineMeta({ title: 'Organisms/JSONEditor', component: JSONEditor });
</script>
<script lang="ts">
  let data = $state<unknown>({ name: 'Bayesforce', active: true, settings: { theme: 'graphite', retries: 3 }, products: ['Closer', 'Mender', 'Seeker'], team: [{ name: 'Avery', role: 'Designer' }, { name: 'Maya', role: 'Engineer' }] });
</script>
<Story name="Nested structure" asChild><div class="demo"><JSONEditor bind:value={data} label="Workspace configuration" /><p>Current value: {JSON.stringify(data)}</p></div></Story>
<Story name="Raw JSON" args={{ value: { project: 'Atlas', flags: { activity: true, metrics: false } }, mode: 'raw', label: 'Raw configuration' }} />
<style>.demo{max-width:800px;padding:24px;font-family:var(--bf-font-body)}.demo p{color:#536158;font-size:11px;overflow-wrap:anywhere}</style>
