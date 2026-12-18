<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TagsInput from '../../src/lib/molecules/TagsInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/TagsInput', component: TagsInput });
</script>

<Story name="Playground" args={{ value: ['Design'], suggestions: ['Design', 'Engineering', 'Research', 'Operations'], placeholder: 'Add a team' }} />
<Story name="Limits and suggestions" asChild><div class="examples"><TagsInput value={['Design']} suggestions={['Engineering','Research']} canAddNew={false} /><TagsInput value={['Design','Research']} maxTags={3} /><TagsInput value={['Archived']} readOnly /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
