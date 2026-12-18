<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import InputHelp from '../../src/lib/atoms/InputHelp.svelte';
  import InputLabel from '../../src/lib/atoms/InputLabel.svelte';
  import TextInput from '../../src/lib/atoms/TextInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/InputHelp', component: InputHelp });
</script>

<Story name="Context hint" asChild>
  <div class="field">
    <span class="label"><InputLabel htmlFor="team-domain">Team domain</InputLabel><InputHelp tooltip="Only members with this email domain can join automatically." /></span>
    <TextInput id="team-domain" placeholder="example.com" />
  </div>
</Story>

<style>.field { display: grid; gap: 7px; width: min(100%, 350px); padding: 20px; }.label { display: flex; align-items: center; gap: 6px; }</style>
