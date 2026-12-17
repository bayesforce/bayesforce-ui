<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Stepper from '../../src/lib/molecules/Stepper.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  const steps = [
    { title: 'Choose source', description: 'Select a data source' },
    { title: 'Configure', description: 'Review the settings' },
    { title: 'Review', description: 'Check before publishing' },
    { title: 'Publish', description: 'Make it available' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Stepper', component: Stepper, argTypes: { orientation: { control: 'select', options: ['horizontal', 'vertical'] } } });
</script>
<script lang="ts">let active = $state(1);</script>
<Story name="Playground" args={{ steps, activeStep: 1, orientation: 'horizontal' }} />
<Story name="Interactive flow" asChild><div class="demo"><Stepper {steps} bind:activeStep={active} onStepClick={(index) => active = index} /><div class="actions"><Button variant="outline" size="sm" disabled={active === 0} onclick={() => active--}>Previous</Button><Button size="sm" disabled={active === steps.length - 1} onclick={() => active++}>Next</Button></div></div></Story>
<Story name="Vertical with error" asChild><div class="demo"><Stepper steps={[steps[0], { ...steps[1], error: true }, steps[2]]} activeStep={1} orientation="vertical" /></div></Story>
<style>.demo{display:grid;gap:26px;max-width:760px;padding:24px;font-family:var(--bf-font-body)}.actions{display:flex;gap:8px}</style>
