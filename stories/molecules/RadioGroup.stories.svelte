<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import RadioGroup from '../../src/lib/molecules/RadioGroup.svelte';
  const options = [
    { value: 'starter', label: 'Starter', description: 'For a small team' },
    { value: 'growth', label: 'Growth', description: 'For a growing organization' },
    { value: 'enterprise', label: 'Enterprise', description: 'For complex workflows' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/RadioGroup', component: RadioGroup });
</script>
<script lang="ts">let selected = $state('growth');</script>
<Story name="Playground" args={{ label: 'Choose a plan', name: 'plan', options, defaultValue: 'growth', helperText: 'You can change this later.' }} />
<Story name="Card choices" asChild><div class="sample"><RadioGroup label="Choose a plan" name="card-plan" {options} variant="card" bind:value={selected} /><p>Selected: {selected}</p></div></Story>
<Story name="Horizontal" asChild><div class="sample"><RadioGroup label="Choose a plan" name="row-plan" {options} direction="row" value="starter" /></div></Story>
<style>.sample{display:grid;gap:20px;max-width:700px;padding:24px;font-family:var(--bf-font-body)}.sample p{color:var(--bf-slate-gray);font-size:13px}</style>
