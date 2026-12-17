<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/TextInput', component: TextInput });
</script>

<Story name="Playground" args={{ placeholder: 'Enter a name', clearable: true, prefixIcon: 'User' }} />
<Story name="States" asChild><div class="examples"><TextInput placeholder="Default" /><TextInput value="Ada Lovelace" clearable /><TextInput placeholder="Error" error /><TextInput placeholder="Disabled" disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
