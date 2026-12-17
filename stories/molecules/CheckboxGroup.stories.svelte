<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import CheckboxGroup from '../../src/lib/molecules/CheckboxGroup.svelte';
  const options = [
    { value: 'email', label: 'Email', description: 'Updates in your inbox', icon: 'Mail' as const },
    { value: 'push', label: 'Push', description: 'Notifications on your device', icon: 'Notification' as const },
    { value: 'sms', label: 'SMS', description: 'Time-sensitive messages' }
  ];
  const { Story } = defineMeta({ title: 'Molecules/CheckboxGroup', component: CheckboxGroup });
</script>
<script lang="ts">let selected = $state(['email']);</script>
<Story name="Playground" args={{ label: 'Notification channels', options, value: ['email'], helperText: 'Choose as many as you like.' }} />
<Story name="Card choices" asChild><div class="sample"><CheckboxGroup label="How should we reach you?" {options} variant="card" bind:value={selected} /><p>Selected: {selected.join(', ') || 'none'}</p></div></Story>
<Story name="Validation and disabled" asChild><div class="sample"><CheckboxGroup label="Required channels" {options} error="Select at least one channel." /><CheckboxGroup label="Locked channels" {options} value={['email']} disabled /></div></Story>
<style>.sample{display:grid;gap:20px;max-width:480px;padding:24px;font-family:var(--bf-font-body)}.sample p{color:var(--bf-slate-gray);font-size:13px}</style>
