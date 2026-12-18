<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ColorInput from '../../src/lib/molecules/ColorInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ColorInput', component: ColorInput, argTypes: { format: { control: 'select', options: ['hex','rgb','hsl'] }, size: { control: 'select', options: ['sm','md','lg'] } } });
</script>
<script lang="ts">let color = $state('');</script>

<Story name="Playground" args={{ value: '#52685B', format: 'hex', showFormatToggle: true }} />
<Story name="Formats" asChild><div class="examples"><ColorInput value="#40594A" format="hex" showFormatToggle /><ColorInput value="#40594A" format="rgb" /><ColorInput value="#40594A" format="hsl" /></div></Story>
<Story name="Sizes and states" asChild><div class="examples"><ColorInput value="#8A9DB3" size="sm" /><ColorInput value="#8A9DB3" size="lg" /><ColorInput value="#8A9DB3" disabled /></div></Story>
<Story name="Bound color" asChild><div class="examples"><ColorInput bind:value={color} showFormatToggle onValueChange={(next) => color = next} /><output>Color: {color || 'none selected'}</output></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
