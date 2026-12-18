<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import InputDescription from '../../src/lib/atoms/InputDescription.svelte';
  import InputLabel from '../../src/lib/atoms/InputLabel.svelte';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/InputDescription', component: InputDescription });
</script>

<Story name="Field guidance" asChild>
  <div class="field">
    <InputLabel htmlFor="workspace-name">Workspace name</InputLabel>
    <TextInput id="workspace-name" aria-describedby="workspace-name-help" placeholder="e.g. Bayesforce" />
    <InputDescription id="workspace-name-help">Use a name your team will recognize.</InputDescription>
  </div>
</Story>

<style>.field { display: grid; gap: 7px; width: min(100%, 350px); padding: 20px; }</style>
