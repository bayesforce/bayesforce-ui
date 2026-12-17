<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import FeatureGrid from '../../src/lib/organisms/FeatureGrid.svelte';

  const { Story } = defineMeta({
    title: 'Organisms/FeatureGrid',
    component: FeatureGrid,
    tags: ['autodocs']
  });
</script>

<Story name="Three features" args={{
  heading: 'Tools shaped around the work',
  description: 'A focused set of capabilities, shown with enough context to make each one useful.',
  features: [
    { eyebrow: '01', title: 'Find the signal', description: 'Bring important details into view.' },
    { eyebrow: '02', title: 'Make a decision', description: 'Keep the relevant context close.' },
    { eyebrow: '03', title: 'Move forward', description: 'Turn the decision into the next action.' }
  ]
}} />
