<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Tree from '../../src/lib/molecules/Tree.svelte';
  import type { TreeNode } from '../../src/lib/molecules/Tree.svelte';
  const data: TreeNode[] = [
    { id: 'src', label: 'src', icon: 'Folder', children: [
      { id: 'atoms', label: 'atoms', icon: 'Folder', children: [{ id: 'button', label: 'Button.svelte', icon: 'File' }, { id: 'icon', label: 'Icon.svelte', icon: 'File' }] },
      { id: 'molecules', label: 'molecules', icon: 'Folder', children: [{ id: 'tabs', label: 'Tabs.svelte', icon: 'File' }, { id: 'tree', label: 'Tree.svelte', icon: 'File' }] },
      { id: 'index', label: 'index.ts', icon: 'File' }
    ] },
    { id: 'public', label: 'public', icon: 'Folder', children: [{ id: 'favicon', label: 'favicon.svg', icon: 'File' }] },
    { id: 'package', label: 'package.json', icon: 'File' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Tree', component: Tree });
</script>
<script lang="ts">let selected = $state<(string | number)[]>(['tree']);</script>
<Story name="Playground" args={{ data, defaultExpandedKeys: ['src', 'molecules'], selectedKeys: ['tree'], selectable: true, multiple: false, showLines: true }} />
<Story name="Multiple selection" asChild><div class="demo"><Tree {data} defaultExpandedKeys={['src', 'atoms', 'molecules']} multiple bind:selectedKeys={selected} /><p>Selected: {selected.join(', ') || 'none'}</p></div></Story>
<Story name="Without guide lines" asChild><div class="demo"><Tree {data} defaultExpandedKeys={['src']} showLines={false} /></div></Story>
<style>.demo{display:grid;gap:12px;width:320px;padding:20px;border:1px solid var(--bf-border-gray);border-radius:10px;font-family:var(--bf-font-body)}.demo p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
