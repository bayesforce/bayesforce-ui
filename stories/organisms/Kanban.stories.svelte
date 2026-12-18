<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Kanban from '../../src/lib/organisms/Kanban.svelte';
  const { Story } = defineMeta({ title: 'Organisms/Kanban', component: Kanban });
</script>
<script lang="ts">
  let columns = $state([
    { id: 'backlog', title: 'Backlog', color: '#8a9c90', cards: [
      { id: '1', title: 'Map the onboarding journey', description: 'Trace the path from invitation to first useful result.', priority: 'urgent' as const, tags: ['Research', 'UX'], assignees: [{ name: 'Avery Chen' }], dueDate: 'Dec 22', subtasks: { completed: 2, total: 5 }, progress: 40 },
      { id: '2', title: 'Draft API integration guide', description: 'Write a clear example for teams adopting the SDK.', priority: 'medium' as const, tags: ['Docs'], assignees: [{ name: 'Maya Rao' }] }
    ] },
    { id: 'active', title: 'In progress', color: '#4b8490', limit: 2, cards: [
      { id: '3', title: 'Build activity dashboard', description: 'Turn recent events into a useful overview.', priority: 'high' as const, tags: ['Frontend'], assignees: [{ name: 'Jordan Lee' }, { name: 'Sam Rivera' }], dueDate: 'Dec 20', subtasks: { completed: 4, total: 6 }, progress: 67 }
    ] },
    { id: 'review', title: 'In review', color: '#b48a4f', cards: [
      { id: '4', title: 'Refine account settings', description: 'Check labels, focus order, and empty states.', priority: 'low' as const, tags: ['Accessibility'], assignees: [{ name: 'Avery Chen' }], progress: 95 }
    ] },
    { id: 'done', title: 'Done', color: '#5e9271', cards: [] }
  ]);
  let lastAction = $state('');
</script>
<Story name="Project board" asChild><div class="demo"><div class="heading"><h2>Project board</h2><p>Find, move, and organize work across the team.</p></div><Kanban bind:columns onCardClick={(card) => lastAction = `Opened ${card.title}`} onCardAction={(action, card) => lastAction = `${action} ${card.title}`} /><p class="status" aria-live="polite">{lastAction}</p></div></Story>
<Story name="Minimal board" args={{ columns, searchable: false, variant: 'minimal', allowAdd: false }} />
<style>.demo{max-width:1150px;padding:24px;font-family:var(--bf-font-body)}.heading h2{font-size:20px;margin:0 0 4px}.heading p,.status{color:#536158;font-size:12px;margin:0 0 18px}.status{margin-top:12px}</style>
