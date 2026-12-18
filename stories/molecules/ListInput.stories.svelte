<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ListInput from '../../src/lib/molecules/ListInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ListInput', component: ListInput });
</script>
<script lang="ts">let tasks = $state<string[]>(['Collect feedback', 'Review design', 'Publish update']);</script>
<Story name="Playground" args={{ label: 'Checklist', defaultValue: ['Collect feedback', 'Review design', 'Publish update'], addButtonLabel: 'Add task', canReorder: true, canDragAndDrop: true, showReorderButtons: true }} />
<Story name="Editable checklist" asChild><div class="sample"><ListInput label="Launch tasks" bind:value={tasks} maxItems={6} placeholder="Add a task" /><p>{tasks.length} tasks</p></div></Story>
<style>.sample{display:grid;gap:12px;max-width:530px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
