<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import LoadingBar from '../../src/lib/atoms/LoadingBar.svelte';
  const { Story } = defineMeta({ title: 'Atoms/LoadingBar', component: LoadingBar, argTypes: { progress: { control: { type: 'range', min: 0, max: 100, step: 1 } }, height: { control: { type: 'range', min: 1, max: 16, step: 1 } } } });
</script>
<script lang="ts">
  import { onMount } from 'svelte';
  let progress = $state(15);
  onMount(() => { const timer = setInterval(() => progress = progress >= 100 ? 0 : progress + 10, 500); return () => clearInterval(timer); });
</script>
<Story name="Playground" args={{ progress: 42, height: 6 }} />
<Story name="Determinate and indeterminate" asChild><div class="examples"><div><strong>Waiting for a response</strong><LoadingBar height={3} /></div><div><strong>Uploading {progress}%</strong><LoadingBar {progress} height={6} /></div></div></Story>
<style>.examples { display: grid; gap: 2rem; max-width: 520px; padding: 1.5rem; }.examples > div { display: grid; gap: .85rem; }.examples strong { color: #303438; font: 650 .85rem var(--bf-font-body,sans-serif); }</style>
