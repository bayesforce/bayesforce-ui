<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Pager from '../../src/lib/molecules/Pager.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Pager', component: Pager, argTypes: { variant: { control: 'select', options: ['paged', 'compact'] } } });
</script>
<script lang="ts">let page = $state(5); let pageSize = $state(10);</script>
<Story name="Playground" args={{ totalPages: 24, page: 5, pageSize: 10, withControls: true, withEdges: true, withGoTo: true, withSizeSelector: true, variant: 'paged' }} />
<Story name="Results navigation" asChild><div class="demo"><div class="results"><strong>Results page {page}</strong><span>Showing {pageSize} items per page</span></div><Pager totalPages={24} bind:page bind:pageSize withEdges withGoTo withSizeSelector /></div></Story>
<Story name="Compact and empty" asChild><div class="demo"><Pager totalPages={12} page={3} variant="compact" withEdges /><Pager totalPages={0} variant="compact" /></div></Story>
<style>.demo{display:grid;gap:20px;justify-items:start;padding:24px;font-family:var(--bf-font-body)}.results{display:grid;gap:4px;font-size:13px}.results span{color:var(--bf-slate-gray)}</style>
