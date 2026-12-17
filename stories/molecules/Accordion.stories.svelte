<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Accordion from '../../src/lib/molecules/Accordion.svelte';
  const items = [
    { id: 'setup', title: 'How do I get started?', subtitle: 'Set up your workspace', content: 'Create a workspace, invite your team, and choose the tools you want to connect.' },
    { id: 'access', title: 'Can I control access?', content: 'Yes. Assign roles and review permissions from workspace settings.', badge: 'Security' },
    { id: 'support', title: 'Where can I get help?', content: 'Contact your team administrator or reach out to support.' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Accordion', component: Accordion });
</script>
<Story name="Playground" args={{ items, value: 'setup', variant: 'bordered' }} />
<Story name="Multiple panels" asChild><div class="sample"><Accordion {items} multiple value={['setup', 'access']} variant="separated" /></div></Story>
<Story name="Flush" asChild><div class="sample"><Accordion {items} variant="flush" size="sm" /></div></Story>
<style>.sample{max-width:620px;padding:24px}</style>
