<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import AvatarsGroup from '../../../src/lib/atoms/Badges/AvatarsGroup.svelte';
  const avatars = [
    { name: 'Sarah Chen', color: '#e9d5ad' }, { name: 'Marcus Vance', color: '#bec8d2' },
    { name: 'Elena Rostova', color: '#d7c6ed' }, { name: 'David Kim', color: '#c5ded6' },
    { name: 'Alex Johnson', color: '#ecc6c2' }, { name: 'Chloe Bennett', color: '#cbd6e9' }
  ];
  const { Story } = defineMeta({
    title: 'Atoms/Badges/AvatarsGroup', component: AvatarsGroup,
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
