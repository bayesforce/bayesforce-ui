<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Tabs from '../../src/lib/molecules/Tabs.svelte';
  import type { TabItem } from '../../src/lib/molecules/Tabs.svelte';
  const items: TabItem[] = [
    { value: 'overview', label: 'Overview', icon: 'Dashboard' },
    { value: 'analytics', label: 'Analytics', icon: 'BarChart', badge: 'New' },
    { value: 'settings', label: 'Settings', icon: 'Settings' },
    { value: 'archive', label: 'Archive', icon: 'Folder', disabled: true }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Tabs', component: Tabs, argTypes: { variant: { control: 'select', options: ['line', 'pill', 'card'] }, direction: { control: 'select', options: ['row', 'column'] }, size: { control: 'select', options: ['sm', 'md', 'lg'] } } });
</script>
<script lang="ts">let active = $state('overview');</script>
<Story name="Playground" args={{ items, value: 'overview', variant: 'line', direction: 'row', size: 'md' }} />
<Story name="Connected content" asChild><div class="demo"><Tabs {items} bind:value={active} /><div class="panel" role="tabpanel"><h3>{items.find((item) => item.value === active)?.label}</h3><p>The selected tab controls the content below. Use arrow keys, Home, and End to move between tabs.</p></div></div></Story>
<Story name="Visual variants" asChild><div class="demo"><Tabs {items} variant="line" /><Tabs {items} variant="pill" /><Tabs {items} variant="card" /><Tabs {items} variant="line" direction="column" /></div></Story>
<style>.demo{display:grid;gap:22px;justify-items:start;max-width:700px;padding:24px;font-family:var(--bf-font-body)}.panel{box-sizing:border-box;width:100%;padding:18px;border:1px solid var(--bf-border-gray);border-radius:8px}.panel h3{margin:0 0 6px;font-size:16px}.panel p{margin:0;color:var(--bf-slate-gray);font-size:13px}</style>
