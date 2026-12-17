<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Button from '../../src/lib/atoms/Button.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/Button',
    component: Button,
    argTypes: {
      variant: { control: 'select', options: ['primary', 'accent', 'secondary', 'text'] }
    }
  });
</script>

<Story name="Primary" args={{ variant: 'primary' }}>Continue</Story>
<Story name="Accent" args={{ variant: 'accent' }}>Take action</Story>
<Story name="Secondary" args={{ variant: 'secondary' }}>Learn more</Story>
<Story name="Text" args={{ variant: 'text' }}>View details</Story>
<Story name="Disabled" args={{ disabled: true }}>Unavailable</Story>
