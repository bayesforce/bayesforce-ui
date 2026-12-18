<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import InputError from '../../src/lib/atoms/InputError.svelte';
  import InputLabel from '../../src/lib/atoms/InputLabel.svelte';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/InputError', component: InputError });
</script>

<Story name="Validation message" asChild>
  <div class="field">
    <InputLabel htmlFor="project-code">Project code</InputLabel>
    <TextInput id="project-code" aria-describedby="project-code-error" aria-invalid="true" value="A" error />
    <InputError id="project-code-error">Enter at least three characters.</InputError>
  </div>
</Story>

<style>.field { display: grid; gap: 7px; width: min(100%, 350px); padding: 20px; }</style>
