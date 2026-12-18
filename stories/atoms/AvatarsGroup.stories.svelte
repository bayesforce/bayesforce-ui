<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import AvatarsGroup from '../../src/lib/atoms/AvatarsGroup.svelte';
  const avatars = [
    { name: 'Sarah Chen' }, { name: 'Marcus Vance' },
    { name: 'Elena Rostova' }, { name: 'David Kim' },
    { name: 'Alex Johnson' }, { name: 'Chloe Bennett' }
  ];
  const { Story } = defineMeta({
    title: 'Atoms/AvatarsGroup', component: AvatarsGroup,
    argTypes: { size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] } }
  });
</script>

<Story name="Playground" args={{ avatars, limit: 4, size: 'md', spacing: -8, zIndexInverted: false }} />
<Story name="Overflow and layering" asChild>
  <div class="stack">
    <AvatarsGroup {avatars} limit={3} total={12} />
    <AvatarsGroup {avatars} limit={4} size="lg" zIndexInverted spacing={-12} />
  </div>
</Story>

<style>.stack { display: grid; gap: 1.5rem; justify-items: start; padding: 1rem; }</style>
