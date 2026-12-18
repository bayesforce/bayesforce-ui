<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Popover from '../../src/lib/molecules/Popover.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Popover', component: Popover });
</script>
<Story name="Click" asChild><div class="sample"><Popover title="Workspace details" content="A compact panel for additional context and actions."><Button variant="outline">Open popover</Button></Popover></div></Story>
<Story name="Hover" asChild><div class="sample"><Popover title="Quick preview" content="Hover or focus the trigger to see this panel." trigger="hover" placement="right"><Button variant="outline">Preview</Button></Popover></div></Story>
<style>.sample{padding:80px;min-height:240px}</style>
