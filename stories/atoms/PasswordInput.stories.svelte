<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import PasswordInput from '../../src/lib/atoms/PasswordInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/PasswordInput', component: PasswordInput });
</script>

<Story name="Playground" args={{ placeholder: 'Enter password', showToggle: true }} />
<Story name="States" asChild><div class="examples"><PasswordInput placeholder="Password" /><PasswordInput placeholder="Error" error /><PasswordInput placeholder="Disabled" disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
