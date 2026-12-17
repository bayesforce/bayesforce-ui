<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Badge from '../../src/lib/atoms/Badge.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/Badge',
    component: Badge,
    tags: ['autodocs'],
    argTypes: {
      tone: { control: 'select', options: ['neutral', 'accent'] }
    }
  });
</script>

<Story name="Neutral" args={{ tone: 'neutral' }}>In progress</Story>
<Story name="Accent" args={{ tone: 'accent' }}>New</Story>
