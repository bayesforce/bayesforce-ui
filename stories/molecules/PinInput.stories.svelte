<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import PinInput from '../../src/lib/molecules/PinInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/PinInput', component: PinInput });
</script>

<Story name="Playground" args={{ length: 6, separator: true, groupSize: 3 }} />
<Story name="Variants" asChild><div class="examples"><PinInput length={4} /><PinInput length={6} mask showMaskToggle /><PinInput length={6} separator error /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
