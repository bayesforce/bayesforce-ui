<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Paragraph from '../../src/lib/atoms/Paragraph.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Paragraph', component: Paragraph, argTypes: { size: { control: 'select', options: ['sm','md','lg'] }, color: { control: 'select', options: ['primary','secondary','tertiary','interactive','success','warning','error'] }, align: { control: 'select', options: ['left','center','right','justify'] }, lineClamp: { control: 'number' } } });
</script>
<Story name="Playground" args={{ text: 'A paragraph gives a person enough context to understand what is happening and choose the next action.', size: 'md', color: 'primary' }} />
<Story name="Sizes and tone" asChild><div class="examples"><Paragraph size="sm" color="secondary">Small supporting copy for controls and compact surfaces.</Paragraph><Paragraph>Standard body copy for the core reading experience.</Paragraph><Paragraph size="lg">Large narrative copy for a high attention introduction.</Paragraph></div></Story>
<Story name="Line clamp" asChild><div class="examples narrow"><Paragraph lineClamp={2}>A longer description can be limited to two lines when a card or list needs a predictable height. Keep the full text available elsewhere so readers can still reach it when they need the detail.</Paragraph></div></Story>
<style>.examples { display: grid; max-width: 620px; padding: 1rem; }.narrow { max-width: 320px; }</style>
