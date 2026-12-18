<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Table from '../../src/lib/organisms/Table.svelte';
  import Avatar from '../../src/lib/atoms/Avatar.svelte';
  import Badge from '../../src/lib/atoms/Badge.svelte';
  const { Story } = defineMeta({ title: 'Organisms/Table', component: Table });
</script>
<script lang="ts">
  let rows = [
    { id: '1', name: 'Avery Chen', email: 'avery@example.com', team: 'Design', status: 'Active', score: 84 },
    { id: '2', name: 'Maya Rao', email: 'maya@example.com', team: 'Engineering', status: 'Active', score: 92 },
    { id: '3', name: 'Jordan Lee', email: 'jordan@example.com', team: 'Product', status: 'Pending', score: 88 },
    { id: '4', name: 'Sam Rivera', email: 'sam@example.com', team: 'Design', status: 'Offline', score: 90 },
  ];
  let selected = $state<string[]>([]);
  let active = $state('');
  let loading = $state(false);
  const columns = [
    { key: 'name', header: 'Member', sortable: true, width: '34%' },
    { key: 'team', header: 'Team', sortable: true },
    { key: 'status', header: 'Status', sortable: true },
    { key: 'score', header: 'Score', sortable: true, align: 'right' as const },
  ];
</script>
<Story name="Team directory" asChild>
  <div class="demo">
    <div class="demo__bar"><div><h2>Team directory</h2><p>Explore members, sort columns, and select rows.</p></div><button type="button" onclick={() => loading = !loading}>{loading ? 'Show data' : 'Show loading'}</button></div>
    <Table data={rows} {columns} selectable bind:selected paginated pageSize={3} {loading} striped onRowClick={(row) => active = String(row.name)}>
      {#snippet renderCell(column, row)}
        {#if column.key === 'name'}<div class="person"><Avatar name={String(row.name)} size="sm" /><div><strong>{String(row.name)}</strong><small>{String(row.email)}</small></div></div>
        {:else if column.key === 'status'}<Badge color={row.status === 'Active' ? 'success' : row.status === 'Pending' ? 'warning' : 'neutral'}>{String(row.status)}</Badge>
        {:else}{String(row[column.key] ?? '—')}{/if}
      {/snippet}
    </Table>
    <p>{selected.length} selected{active ? ` · Opened ${active}` : ''}</p>
  </div>
</Story>
<Story name="Compact bordered" args={{ data: rows, columns, size: 'sm', bordered: true, hoverable: false }} />
<style>
  .demo{max-width:900px;padding:26px;font-family:var(--bf-font-body)}
  .demo__bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.demo__bar h2{font-size:19px;margin:0}.demo__bar p,.demo>p{font-size:12px;color:#536158}.demo__bar button{padding:8px 12px;background:white;border:1px solid #dce4dd;border-radius:6px;cursor:pointer}
  .person{display:flex;align-items:center;gap:10px}.person strong,.person small{display:block}.person small{margin-top:2px;color:#536158;font-size:11px}
</style>
