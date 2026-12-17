<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Mentions from '../../src/lib/molecules/Mentions.svelte';
  const options = [
    { value: 'sarah', label: 'Sarah Chen', sublabel: 'Product designer', avatar: '/brand/chat/sarah.jpg' },
    { value: 'marcus', label: 'Marcus Vance', sublabel: 'Product lead', avatar: '/brand/chat/marcus.jpg' },
    { value: 'team', label: 'Design team', sublabel: 'Group mention', icon: 'UserGroup' as const }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Mentions', component: Mentions });
</script>
<script lang="ts">let message = $state('Review this with '); let lastMention = $state('');</script>
<Story name="Playground" args={{ options, label: 'Message', placeholder: 'Type @ to mention a teammate', rows: 4, helperText: 'Use arrow keys and Enter to choose a mention.' }} />
<Story name="Conversation composer" asChild><div class="sample"><Mentions {options} label="Reply" prefix={['@', '#']} bind:value={message} onSelectMention={(option) => lastMention = option.label} /><p>Last mention: {lastMention || 'none'}</p></div></Story>
<style>.sample{display:grid;gap:13px;max-width:460px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
