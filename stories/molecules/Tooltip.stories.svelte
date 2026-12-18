<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Tooltip from '../../src/lib/molecules/Tooltip.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Tooltip', component: Tooltip });
</script>
<Story name="Placements" asChild><div class="sample"><Tooltip content="Shown above" placement="top"><Button variant="outline">Top</Button></Tooltip><Tooltip content="Shown below" placement="bottom"><Button variant="outline">Bottom</Button></Tooltip><Tooltip content="Shown to the left" placement="left"><Button variant="outline">Left</Button></Tooltip><Tooltip content="Shown to the right" placement="right"><Button variant="outline">Right</Button></Tooltip></div></Story>
<Story name="Disabled" asChild><div class="sample"><Tooltip content="This stays hidden" disabled><Button variant="outline">No tooltip</Button></Tooltip></div></Story>
<style>.sample{display:flex;gap:35px;align-items:center;justify-content:center;min-height:300px;padding:40px}</style>
