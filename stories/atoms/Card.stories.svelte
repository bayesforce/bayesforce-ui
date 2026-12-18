<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Card from '../../src/lib/atoms/Card.svelte';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import type { CardElement, CardElevation, CardPadding, CardRadius, CardVariant } from '../../src/lib/atoms/Card.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Card', component: Card });
</script>

<script lang="ts">
  let element = $state<CardElement>('article');
  let variant = $state<CardVariant>('default');
  let elevation = $state<CardElevation>('sm');
  let radius = $state<CardRadius>('md');
  let padding = $state<CardPadding>('md');
  let bordered = $state(true);
  let hoverable = $state(false);
</script>

<Story name="Playground" asChild>
  <div class="playground">
    <div class="controls">
      <label>Element <select bind:value={element}><option value="div">div</option><option value="article">article</option><option value="section">section</option><option value="aside">aside</option></select></label>
      <label>Surface <select bind:value={variant}><option value="default">Default</option><option value="glass">Glass</option><option value="subtle">Subtle</option><option value="ghost">Ghost</option></select></label>
      <label>Elevation <select bind:value={elevation}><option value="none">None</option><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select></label>
      <label>Radius <select bind:value={radius}><option value="none">None</option><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option><option value="xl">Extra large</option></select></label>
      <label>Padding <select bind:value={padding}><option value="none">None</option><option value="sm">Small</option><option value="md">Medium</option><option value="lg">Large</option></select></label>
      <label class="check"><input type="checkbox" bind:checked={bordered} />Border</label>
      <label class="check"><input type="checkbox" bind:checked={hoverable} />Hover lift</label>
    </div>
    <Card as={element} {variant} {elevation} {radius} {padding} {bordered} {hoverable}><h3>Workspace overview</h3><p>A flexible surface for content supplied by the product.</p></Card>
  </div>
</Story>

<Story name="Surfaces" asChild><div class="examples">
  <Card as="article"><Badge color="neutral" variant="subtle">Default</Badge><h3>Outlined</h3><p>A white surface with a quiet border.</p></Card>
  <Card as="article" variant="subtle" elevation="none"><h3>Subtle</h3><p>A soft tint for supporting content.</p></Card>
  <Card as="article" variant="glass" elevation="md"><h3>Glass</h3><p>A translucent surface over a backdrop.</p></Card>
  <Card as="article" elevation="lg" hoverable><h3>Interactive</h3><p>Lift on hover when the surface invites action.</p><Button size="sm">Continue</Button></Card>
</div></Story>

<style>
  .playground { display: grid; gap: 1.25rem; max-width: 480px; padding: 1rem; }
  .controls { display: flex; flex-wrap: wrap; gap: .75rem; }
  .controls label { display: grid; gap: .3rem; color: var(--bf-slate-gray); font: 600 .7rem var(--bf-font-body, sans-serif); }
  .controls label.check { display: flex; align-items: center; gap: .4rem; }
  .controls select { padding: .45rem .55rem; border: 1px solid var(--bf-border-gray); border-radius: 6px; background: white; color: var(--bf-graphite); font: 500 .8rem var(--bf-font-body, sans-serif); }
  .examples { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 1rem; max-width: 980px; padding: 1rem; background: #f9faf9; }
  .examples :global(.bf-card) { display: flex; flex-direction: column; align-items: start; gap: .9rem; }
  h3 { margin: 0 0 .6rem; font-size: 1.1rem; }
  p { margin: 0; color: var(--bf-slate-gray); line-height: 1.5; font-size: .875rem; }
</style>
