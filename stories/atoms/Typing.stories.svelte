<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Typing from '../../src/lib/atoms/Typing.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Typing', component: Typing, argTypes: { speed: { control: { type: 'number', min: 10, max: 500 } }, delay: { control: 'number' }, eraseSpeed: { control: 'number' }, eraseDelay: { control: 'number' }, loop: { control: 'boolean' }, size: { control: 'select', options: ['xs','sm','md','lg','xl'] } } });
</script>
<Story name="Playground" args={{ text: 'Welcome to Bayesforce UI.', speed: 45, size: 'lg', cursor: '|' }} />
<Story name="Sequence" args={{ text: ['Closer helps teams move forward.', 'Mender keeps service in motion.', 'Seeker makes discovery easier.'], speed: 45, eraseSpeed: 25, eraseDelay: 1300, loop: true, size: 'lg', cursor: '▋' }} />
