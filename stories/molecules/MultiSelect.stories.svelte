<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import MultiSelect from '../../src/lib/molecules/MultiSelect.svelte';
  const options = [
    { value: 'design', label: 'Design', icon: 'Edit' as const },
    { value: 'engineering', label: 'Engineering', icon: 'Settings' as const },
    { value: 'research', label: 'Research', icon: 'Search' as const },
    { value: 'operations', label: 'Operations', icon: 'Dashboard' as const }
  ];
  const { Story } = defineMeta({ title: 'Molecules/MultiSelect', component: MultiSelect });
</script>
<script lang="ts">let selected = $state(['design', 'research']);</script>
<Story name="Playground" args={{ options, label: 'Teams', defaultValue: ['design'], searchable: true, clearable: true }} />
<Story name="Selected chips" asChild><div class="sample"><MultiSelect {options} label="Collaborating teams" searchable bind:value={selected} /><p>Selected: {selected.join(', ') || 'none'}</p></div></Story>
<style>.sample{display:grid;gap:14px;max-width:420px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
