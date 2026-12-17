<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Card from '../../src/lib/atoms/Card.svelte';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import type { CardElement, CardPadding, CardVariant } from '../../src/lib/atoms/Card.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/Card',
    component: Card,
    argTypes: {
      as: { control: 'select', options: ['div', 'article', 'section', 'aside', 'li'] },
      variant: { control: 'select', options: ['outlined', 'elevated', 'plain'] },
      padding: { control: 'select', options: ['none', 'sm', 'md', 'lg'] }
    }
  });
</script>

<script lang="ts">
  let element = $state<CardElement>('article');
  let variant = $state<CardVariant>('outlined');
  let padding = $state<CardPadding>('md');
</script>

<Story name="Playground" asChild>
  <div class="playground">
    <div class="controls">
      <label>Element <select bind:value={element}><option value="div">div</option><option value="article">article</option><option value="section">section</option><option value="aside">aside</option></select></label>
      <label>Surface <select bind:value={variant}><option value="outlined">Outlined</option><option value="elevated">Elevated</option><option value="plain">Plain</option></select></label>
      <label>Padding <select bind:value={padding}><option value="none">None</option><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select></label>
    </div>
    <Card as={element} {variant} {padding}><h3>Workspace overview</h3><p>A flexible surface for content supplied by the product.</p></Card>
  </div>
</Story>
<Story name="Variants" asChild><div class="examples">
  <Card as="article"><Badge color="neutral" variant="subtle">Overview</Badge><h3>Outlined</h3><p>A quiet border defines the surface.</p></Card>
  <Card as="article" variant="elevated"><h3>Elevated</h3><p>A soft shadow adds depth when needed.</p><Button size="sm">Continue</Button></Card>
  <Card as="section" variant="plain"><h3>Plain</h3><p>Content can sit directly on its parent surface.</p></Card>
</div></Story>

<style>
  .playground { display: grid; gap: 1.25rem; max-width: 400px; padding: 1rem; }
  .controls { display: flex; flex-wrap: wrap; gap: .75rem; }
  .controls label { display: grid; gap: .3rem; color: var(--bf-slate-gray); font: 600 .7rem var(--bf-font-body, sans-serif); }
  .controls select { padding: .45rem .55rem; border: 1px solid var(--bf-border-gray); border-radius: 6px; background: white; color: var(--bf-graphite); font: 500 .8rem var(--bf-font-body, sans-serif); }
  .examples { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; max-width: 850px; padding: 1rem; }
  .examples :global(.bf-card) { display: flex; flex-direction: column; align-items: start; gap: .9rem; }
  h3 { margin: 0 0 .6rem; font-size: 1.1rem; }
  p { margin: 0; color: var(--bf-slate-gray); line-height: 1.5; font-size: .875rem; }
</style>
