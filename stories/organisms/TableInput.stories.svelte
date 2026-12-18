<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TableInput from '../../src/lib/organisms/TableInput.svelte';
  const columns = [
    { header: 'Name', accessor: 'name', type: 'text' as const, placeholder: 'Enter name' },
    { header: 'Quantity', accessor: 'quantity', type: 'number' as const },
    { header: 'Status', accessor: 'status', type: 'select' as const, options: [{ label: 'Planned', value: 'planned' }, { label: 'Active', value: 'active' }] }
  ];
  const { Story } = defineMeta({ title: 'Organisms/TableInput', component: TableInput });
</script>
<script lang="ts">let rows = $state([{ name: 'Design review', quantity: 2, status: 'active' }, { name: 'Engineering check', quantity: 1, status: 'planned' }]);</script>
<Story name="Playground" args={{ columns, label: 'Work items', defaultValue: rows, addButtonLabel: 'Add work item' }} />
<Story name="Editable rows" asChild><div class="sample"><TableInput {columns} label="Project tasks" bind:value={rows} /><p>{rows.length} rows</p></div></Story>
<style>.sample{display:grid;gap:13px;max-width:710px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
