<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import DropdownPlayground from './DropdownPlayground.svelte';
  import Dropdown from '../../src/lib/molecules/Dropdown.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  import Avatar from '../../src/lib/atoms/Avatar.svelte';
  import type { DropdownMenuItem } from '../../src/lib/molecules/dropdown.js';

  const actions: DropdownMenuItem[] = [
    { key: 'edit', label: 'Edit document', icon: 'Edit', shortcut: '⌘E' },
    { key: 'duplicate', label: 'Duplicate', icon: 'Copy', shortcut: '⌘D' },
    { key: 'share', label: 'Share link', icon: 'Share' },
    { key: 'export', label: 'Export', icon: 'Download', children: [
      { key: 'pdf', label: 'PDF document', icon: 'File' },
      { key: 'csv', label: 'CSV spreadsheet', icon: 'Table' },
      { key: 'source', label: 'Source archive', icon: 'Download' }
    ] },
    { key: 'divider', type: 'divider' },
    { key: 'delete', label: 'Delete document', icon: 'Delete', danger: true, shortcut: '⌘⌫' }
  ];
  const views: DropdownMenuItem[] = [
    { key: 'view-group', label: 'View as', type: 'group' },
    { key: 'grid', label: 'Grid view', icon: 'Grid' },
    { key: 'table', label: 'Table view', icon: 'Table' },
    { key: 'disabled', label: 'Calendar view', disabled: true }
  ];
  const { Story } = defineMeta({
    title: 'Molecules/Dropdown', component: DropdownPlayground,
    argTypes: {
      trigger: { control: 'select', options: ['click', 'hover', 'contextMenu'] },
      placement: { control: 'select', options: ['bottomLeft', 'bottomRight', 'topLeft', 'topRight', 'rightTop', 'rightBottom', 'leftTop', 'leftBottom'] }
    }
  });
</script>

<script lang="ts">
  let selectedView = $state<(string | number)[]>(['grid']);
  let lastAction = $state('No action selected');
  let menuOpen = $state(false);
</script>

<Story name="Playground" args={{ items: actions, trigger: 'click', placement: 'bottomLeft', arrow: true, selectable: false, selectedKeys: [], truncate: true, closeOnSelect: true, disabled: false }} />

<Story name="Selectable with header and footer" asChild>
  <div class="demo">
    {#snippet header()}
      <div class="profile"><Avatar name="Sagar Udasi" size="sm" /><span><strong>Sagar Udasi</strong><small>Workspace owner</small></span></div>
    {/snippet}
    {#snippet footer()}<span>View preference applies to this workspace.</span>{/snippet}
    <Dropdown items={views} selectable selectedKeys={selectedView} menuHeader={header} menuFooter={footer} onSelect={(item) => selectedView = [item.key]}>
      <Button variant="outline" rightIcon="ArrowDown">View: {selectedView[0]}</Button>
    </Dropdown>
  </div>
</Story>

<Story name="Nested actions and keyboard navigation" asChild>
  <div class="demo">
    <Dropdown items={actions} arrow onSelect={(item) => lastAction = typeof item.label === 'string' ? item.label : String(item.key)}>
      <Button variant="outline" rightIcon="ArrowDown">Document actions</Button>
    </Dropdown>
    <p aria-live="polite">{lastAction}</p>
    <p>Use ↑ and ↓ to move, → to open Export, ← to return, and Enter to choose.</p>
  </div>
</Story>

<Story name="Hover and context menu" asChild>
  <div class="demo row">
    <Dropdown items={actions} trigger="hover" placement="bottomLeft"><Button variant="outline">Hover or focus</Button></Dropdown>
    <Dropdown items={actions} trigger="contextMenu"><Button variant="outline">Right click</Button></Dropdown>
  </div>
</Story>

<Story name="Placement and controlled visibility" asChild>
  <div class="demo row">
    <Dropdown items={actions} placement="topRight" arrow bind:open={menuOpen} onOpenChange={(next) => menuOpen = next}>
      <Button variant="outline" rightIcon="ArrowDown">Open above</Button>
    </Dropdown>
    <span>Menu is {menuOpen ? 'open' : 'closed'}.</span>
  </div>
</Story>

<style>
  .demo { display: grid; justify-items: start; align-content: start; gap: 16px; min-height: 330px; padding: 70px; font-family: var(--bf-font-body); }
  .row { display: flex; align-items: flex-start; gap: 24px; }
  .demo p,.demo span { color: var(--bf-slate-gray); font-size: 13px; }
  .profile { display: flex; align-items: center; gap: 9px; }
  .profile span { display: grid; gap: 2px; }
  .profile strong { color: var(--bf-graphite); font-size: 12px; }
  .profile small { color: var(--bf-slate-gray); font-size: 11px; }
</style>
