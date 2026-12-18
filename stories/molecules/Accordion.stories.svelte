<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Accordion from '../../src/lib/molecules/Accordion.svelte';
  import type { AccordionItem } from '../../src/lib/molecules/Accordion.svelte';
  const items: AccordionItem[] = [
    { id: 'setup', title: 'How do I get started?', subtitle: 'Set up your workspace', icon: 'Settings', content: 'Create a workspace, invite your team, and choose the tools you want to connect.' },
    { id: 'access', title: 'Can I control access?', subtitle: 'Roles and permissions', icon: 'UserGroup', content: 'Yes. Assign roles and review permissions from workspace settings.', badge: 'Security' },
    { id: 'support', title: 'Where can I get help?', icon: 'HelpCircle', content: 'Contact your team administrator or reach out to support.' },
    { id: 'archived', title: 'Archived workspace', content: 'This workspace is no longer available.', disabled: true }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Accordion', component: Accordion });
</script>
<script lang="ts">let open = $state<string | string[]>(['setup', 'access']);</script>
<Story name="Playground" args={{ items, defaultValue: 'setup', variant: 'bordered' }} />
<Story name="Multiple panels" asChild><div class="sample"><Accordion {items} multiple bind:value={open} variant="separated" /><p class="selection">Open: {Array.isArray(open) ? open.join(', ') || 'none' : open || 'none'}</p></div></Story>
<Story name="Flush and left chevron" asChild><div class="sample"><Accordion {items} variant="flush" size="sm" chevronPosition="left" defaultValue="access" /></div></Story>
<Story name="Composed content" asChild><div class="sample">
  {#snippet details(item: AccordionItem)}<p class="body-copy">{item.content}</p><small class="body-note">Workspace guide · {item.title}</small>{/snippet}
  <Accordion {items} variant="ghost" defaultValue="setup" renderContent={details} />
</div></Story>
<style>.sample{max-width:680px;padding:24px}.selection,.body-note{color:#536158;font:500 12px/1.5 var(--bf-font-body)}.selection{margin:12px 0 0}.body-copy{margin:0 0 8px}</style>
