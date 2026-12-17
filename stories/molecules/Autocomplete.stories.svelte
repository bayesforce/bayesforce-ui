<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Autocomplete from '../../src/lib/molecules/Autocomplete.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Autocomplete', component: Autocomplete });
</script>

<Story name="Playground" args={{ data: ['Closer', 'Financer', 'Investor', 'Mender', 'Seeker', 'Thinklab'], placeholder: 'Find a product' }} />
<Story name="Rich suggestions" asChild><div class="examples"><Autocomplete data={[{value:'closer',label:'Closer',description:'Sales workspace'},{value:'mender',label:'Mender',description:'Service workspace'},{value:'seeker',label:'Seeker',description:'Discovery workspace'}]} placeholder="Choose a workspace" /><Autocomplete data={['Closer','Seeker']} disabled /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
