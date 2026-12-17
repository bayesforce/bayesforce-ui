<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Avatar from '../../../src/lib/atoms/Badges/Avatar.svelte';
  const { Story } = defineMeta({
    title: 'Atoms/Badges/Avatar', component: Avatar,
    argTypes: {
      size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
      status: { control: 'select', options: [undefined, 'online', 'offline', 'busy', 'away'] }
    }
  });
</script>

<Story name="Playground" args={{ name: 'Sagar Udasi', size: 'md', status: 'online' }} />
<Story name="Sizes" asChild>
  <div class="row">
    <Avatar name="Sagar Udasi" size="xs" /><Avatar name="Sagar Udasi" size="sm" />
    <Avatar name="Sagar Udasi" size="md" /><Avatar name="Sagar Udasi" size="lg" /><Avatar name="Sagar Udasi" size="xl" />
  </div>
</Story>
<Story name="Status and fallback" asChild>
  <div class="row">
    <Avatar name="Sarah Chen" status="online" /><Avatar name="Marcus Vance" status="busy" />
    <Avatar name="Elena Rostova" status="away" /><Avatar name="David Kim" status="offline" />
    <Avatar name="Alex Johnson" src="/missing-avatar.png" color="#7c3aed" />
  </div>
</Story>

<style>.row { display: flex; align-items: center; gap: 1rem; padding: 1rem; }</style>
