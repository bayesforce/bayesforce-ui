<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Text from '../../src/lib/atoms/Text.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Text', component: Text, argTypes: { as: { control: 'select', options: ['span','div','label','p','strong','em','small','code'] }, size: { control: 'select', options: ['xs','sm','md','lg','xl'] }, color: { control: 'select', options: ['primary','secondary','tertiary','interactive','soft','success','warning','error'] }, fontFamily: { control: 'select', options: ['default','serif','handwritten','monospace'] } } });
</script>
<Story name="Playground" args={{ text: 'Clear typography makes a useful interface.', as: 'span', size: 'md', color: 'primary' }} />
<Story name="Scale and emphasis" asChild><div class="examples"><Text size="xs">Extra small support text</Text><Text size="sm">Small support text</Text><Text size="md">Standard interface text</Text><Text size="lg" strong>Large and strong</Text><Text size="xl" stronger>Extra large and stronger</Text></div></Story>
<Story name="Color and decoration" asChild><div class="examples"><Text color="secondary">Secondary information</Text><Text color="interactive" decoration="underline">Interactive text</Text><Text color="success">Success message</Text><Text color="warning">Warning message</Text><Text color="error">Error message</Text><Text highlighted>Highlighted note</Text></div></Story>
<Story name="Truncation" asChild><div class="examples"><Text text="A long project name that is abbreviated by character count" truncate={24} /><div style="max-width: 200px"><Text as="div" truncate text="A longer label that takes more space than this column allows" /></div></div></Story>
<style>.examples { display: grid; justify-items: start; gap: .85rem; padding: 1rem; }</style>
