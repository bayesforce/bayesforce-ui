<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Loader from '../../src/lib/atoms/Loader.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Loader', component: Loader, argTypes: { size: { control: 'select', options: ['sm','md','lg'] }, color: { control: 'select', options: ['primary','neutral','white'] } } });
</script>
<Story name="Playground" args={{ size: 'md', color: 'primary' }} />
<Story name="Sizes and colors" asChild><div class="row"><Loader size="sm" /><Loader /><Loader size="lg" /><Loader color="neutral" /><span class="dark"><Loader color="white" /></span></div></Story>
<style>.row { display: flex; align-items: center; gap: 1.5rem; padding: 1rem; }.dark { padding: .7rem; border-radius: 6px; background: #303438; }</style>
