<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Welcome from './Welcome.svelte';

  const { Story } = defineMeta({
    title: 'Welcome',
    component: Welcome,
    parameters: { layout: 'fullscreen', controls: { disable: true } }
  });
</script>

<Story name="Introduction" />
