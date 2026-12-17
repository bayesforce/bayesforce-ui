<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Breadcrumbs from '../../src/lib/molecules/Breadcrumbs.svelte';
  const items = [
    { label: 'Workspaces', href: '#workspaces', icon: 'Folder' as const },
    { label: 'Design team', href: '#design' },
    { label: 'Components', href: '#components' },
    { label: 'Navigation' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Breadcrumbs', component: Breadcrumbs });
</script>
<Story name="Playground" args={{ items, showHomeIcon: true, separator: 'ChevronRight' }} />
<Story name="Compact trail" asChild><div class="demo"><Breadcrumbs items={[{ label: 'Library', href: '#library' }, { label: 'Navigation' }]} showHomeIcon={false} /></div></Story>
<style>.demo{padding:24px}</style>
