<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TreeSelect from '../../src/lib/molecules/TreeSelect.svelte';
  import type { TreeSelectOption } from '../../src/lib/molecules/TreeSelect.svelte';
  const options: TreeSelectOption[] = [
    { value: 'company', label: 'Company', icon: 'Folder', children: [
      { value: 'product', label: 'Product', icon: 'Folder', children: [{ value: 'design', label: 'Design' }, { value: 'engineering', label: 'Engineering' }] },
      { value: 'operations', label: 'Operations', icon: 'Folder', children: [{ value: 'finance', label: 'Finance' }, { value: 'people', label: 'People' }] }
    ] }
  ];
  const { Story } = defineMeta({ title: 'Molecules/TreeSelect', component: TreeSelect });
</script>
<script lang="ts">let selected = $state<string | string[]>(['design', 'people']);</script>
<Story name="Playground" args={{ options, label: 'Team', searchable: true, onlyLeafSelectable: true, defaultValue: 'engineering' }} />
<Story name="Multiple tree selection" asChild><div class="sample"><TreeSelect {options} label="Teams with access" treeCheckable onlyLeafSelectable searchable bind:value={selected} /><p>Selected: {Array.isArray(selected) ? selected.join(', ') : selected}</p></div></Story>
<style>.sample{display:grid;gap:14px;max-width:400px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
