<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import SearchInput from '../../src/lib/atoms/SearchInput.svelte';
  const { Story } = defineMeta({ title: 'Atoms/SearchInput', component: SearchInput });
</script>

<Story name="Playground" args={{ placeholder: 'Search records' }} />
<Story name="States" asChild><div class="examples"><SearchInput placeholder="Search" /><SearchInput value="Portfolio" /><SearchInput loading placeholder="Loading results" /><SearchInput disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
