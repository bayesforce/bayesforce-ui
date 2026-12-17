<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ColorInput from '../../src/lib/molecules/ColorInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ColorInput', component: ColorInput });
</script>

<Story name="Playground" args={{ value: '#303438', showFormatToggle: true }} />
<Story name="Formats" asChild><div class="examples"><ColorInput value="#40594A" format="hex" /><ColorInput value="#40594A" format="rgb" /><ColorInput value="#40594A" format="hsl" /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
