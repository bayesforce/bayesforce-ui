<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Button from '../../src/lib/atoms/Button.svelte';
  import { ICON_CATALOGUE } from '../../src/lib/atoms/iconCatalogue.js';

  const variants = ['primary', 'secondary', 'outline', 'accent', 'danger', 'text', 'link'] as const;
  const sizes = ['xs', 'sm', 'md', 'lg'] as const;
  const iconNames = [undefined, ...ICON_CATALOGUE.map((icon) => icon.name)];
  const { Story } = defineMeta({
    title: 'Atoms/Button',
    component: Button,
    argTypes: {
      variant: { control: 'select', options: variants },
      size: { control: 'select', options: sizes },
      leftIcon: { control: 'select', options: iconNames },
      rightIcon: { control: 'select', options: iconNames },
      type: { control: 'select', options: ['button', 'submit', 'reset'] },
      loading: { control: 'boolean' },
      fullWidth: { control: 'boolean' },
      rounded: { control: 'boolean' },
      disabled: { control: 'boolean' }
    }
  });
</script>

<Story name="Playground" args={{ variant: 'primary', size: 'md', leftIcon: 'Add', loading: false, fullWidth: false, rounded: false, disabled: false }}>New project</Story>

<Story name="Variants" asChild><div class="row">
  {#each variants as variant}<Button {variant}>{variant}</Button>{/each}
</div></Story>

<Story name="Sizes" asChild><div class="row">
  {#each sizes as size}<Button {size} leftIcon="Add">{size} button</Button>{/each}
</div></Story>

<Story name="Icon actions" asChild><div class="row">
  <Button leftIcon="Add">New project</Button>
  <Button variant="secondary" rightIcon="ArrowRight">Continue</Button>
  <Button variant="outline" leftIcon="Check">Saved</Button>
  <Button variant="text" leftIcon="Search">Search</Button>
</div></Story>

<Story name="Loading and disabled" asChild><div class="row">
  <Button loading>Saving</Button>
  <Button variant="secondary" loading loadingText="Deploying">Deploy</Button>
  <Button variant="outline" disabled>Unavailable</Button>
</div></Story>

<Story name="Width and shape" asChild><div class="stack">
  <Button fullWidth rightIcon="ArrowRight">Continue</Button>
  <Button rounded leftIcon="Add">Create item</Button>
</div></Story>

<style>
  .row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 1rem; }
  .stack { display: grid; justify-items: start; gap: 1rem; max-width: 420px; padding: 1rem; }
</style>
