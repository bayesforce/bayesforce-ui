<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import FeatureCard from '../../src/lib/molecules/FeatureCard.svelte';

  const { Story } = defineMeta({
    title: 'Molecules/FeatureCard',
    component: FeatureCard,
    tags: ['autodocs']
  });
</script>

<Story name="With eyebrow" args={{ eyebrow: 'Workspace', title: 'A clearer view of your work', description: 'Keep the most useful signals together so the next step is easy to see.' }} />
<Story name="Without eyebrow" args={{ title: 'Built for focus', description: 'A simple place for the work that matters now.' }} />
