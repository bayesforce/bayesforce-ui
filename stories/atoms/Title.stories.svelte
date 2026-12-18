<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Title from '../../src/lib/atoms/Title.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Title', component: Title, argTypes: { as: { control: 'select', options: ['h1','h2','h3','h4','h5','h6'] }, weight: { control: 'select', options: ['normal','medium','semibold','bold','extrabold'] }, fontFamily: { control: 'select', options: ['default','serif','handwritten','monospace'] } } });
</script>
<Story name="Playground" args={{ text: 'Design that makes the next step clear', as: 'h1', weight: 'bold' }} />
<Story name="Heading hierarchy" asChild><div class="examples"><Title as="h1">Page title</Title><Title as="h2">Section heading</Title><Title as="h3">Subsection heading</Title><Title as="h4">Card heading</Title><Title as="h5">Small heading</Title><Title as="h6">Compact heading</Title></div></Story>
<Story name="Weights and truncation" asChild><div class="examples"><Title as="h3" weight="medium">Medium heading</Title><Title as="h3" weight="extrabold">Strong heading</Title><Title as="h3" text="A detailed heading for a narrow card that needs to fit" truncate={27} /></div></Story>
<style>.examples { display: grid; gap: 1.3rem; max-width: 650px; padding: 1rem; }</style>
