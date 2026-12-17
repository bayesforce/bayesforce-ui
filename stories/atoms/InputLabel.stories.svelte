<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import InputLabel from '../../src/lib/atoms/InputLabel.svelte';
  import InputDescription from '../../src/lib/atoms/InputDescription.svelte';
  import InputError from '../../src/lib/atoms/InputError.svelte';
  import InputHelp from '../../src/lib/atoms/InputHelp.svelte';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/InputLabel', component: InputLabel });
</script>
<Story name="Field anatomy" asChild><div class="examples"><InputLabel htmlFor="example" required>Project name <InputHelp tooltip="Name shown to your team" /></InputLabel><TextInput id="example" placeholder="E.g. Seeker" /><InputDescription>Choose a short, recognizable name.</InputDescription><InputError>Project name is required.</InputError></div></Story>
<style>.examples { display: grid; justify-items: start; gap: .5rem; max-width: 320px; padding: 1rem; }</style>
