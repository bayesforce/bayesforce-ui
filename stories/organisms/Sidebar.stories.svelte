<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Sidebar from '../../src/lib/organisms/Sidebar.svelte';
  import Avatar from '../../src/lib/atoms/Avatar.svelte';
  import type { SidebarGroup } from '../../src/lib/organisms/sidebar.js';
  const items: SidebarGroup[] = [
    { title: 'Workspace', items: [
      { id: 'overview', label: 'Overview', icon: 'Dashboard' },
      { id: 'projects', label: 'Projects', icon: 'Folder', badge: 4, items: [
        { id: 'active', label: 'Active projects' }, { id: 'archive', label: 'Archive' }
      ] },
      { id: 'reports', label: 'Reports', icon: 'BarChart' }
    ] },
    { title: 'Manage', items: [
      { id: 'team', label: 'Team', icon: 'UserGroup' },
      { id: 'settings', label: 'Settings', icon: 'Settings' }
    ] }
  ];
  const { Story } = defineMeta({ title: 'Organisms/Sidebar', component: Sidebar, argTypes: { variant: { control: 'select', options: ['default', 'subtle', 'dark'] } } });
</script>
<script lang="ts">let active = $state('active'); let collapsed = $state(false);</script>
<Story name="Playground" args={{ items, defaultActiveId: 'active', variant: 'default', collapsible: true, collapsedTooltips: true }} />
<Story name="Workspace shell" asChild>
  <div class="shell">
    {#snippet header(isCollapsed)}<strong class="brand">{isCollapsed ? 'B' : 'Bayesforce'} {#if !isCollapsed}<span>Studio</span>{/if}</strong>{/snippet}
    {#snippet footer(isCollapsed)}<div class="profile"><Avatar name="Sagar Udasi" size="sm" />{#if !isCollapsed}<span>Sagar Udasi</span>{/if}</div>{/snippet}
    <Sidebar {items} header={header} footer={footer} bind:activeId={active} bind:collapsed collapsible />
    <main><h2>{active === 'active' ? 'Active projects' : active.charAt(0).toUpperCase() + active.slice(1)}</h2><p>The selected sidebar item drives the workspace content. Collapse the sidebar to open Projects from its icon.</p></main>
  </div>
</Story>
<Story name="Dark studio" asChild><div class="shell"><Sidebar {items} defaultActiveId="reports" variant="dark" /><main><h2>Reports</h2><p>Dark navigation beside a light workspace canvas.</p></main></div></Story>
<style>.shell{display:flex;height:520px;max-width:850px;overflow:hidden;border:1px solid var(--bf-border-gray);border-radius:12px;font-family:var(--bf-font-body)}main{flex:1;padding:32px;background:#fafbfa}main h2{margin:0 0 8px;font-size:20px}main p{max-width:44ch;margin:0;color:var(--bf-slate-gray);font-size:13px;line-height:1.5}.brand{white-space:nowrap;font-size:14px}.brand span{color:var(--bf-slate-gray);font-weight:500}.profile{display:flex;align-items:center;gap:9px;white-space:nowrap;font-size:12px;font-weight:650}</style>
