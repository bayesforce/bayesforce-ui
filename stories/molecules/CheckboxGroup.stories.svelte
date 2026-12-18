<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import CheckboxGroup from '../../src/lib/molecules/CheckboxGroup.svelte';
  import type { ChoiceOption } from '../../src/lib/molecules/CheckboxGroup.svelte';

  const cardOptions: ChoiceOption[] = [
    { value: 'email', label: 'Email digest', description: 'A daily summary of activity and updates in your inbox.', icon: 'Mail' },
    { value: 'push', label: 'Push notifications', description: 'Updates on your device as they happen', icon: 'Notification' },
    { value: 'sms', label: 'SMS alerts', description: 'Important messages for time-sensitive events.', icon: 'Call' },
    { value: 'legacy', label: 'Legacy channel', description: 'Unavailable for new workspaces.', disabled: true }
  ];

  const simpleOptions: ChoiceOption[] = [
    { value: 'email', label: 'Email digest' },
    { value: 'push', label: 'Push notifications' },
    { value: 'sms', label: 'SMS alerts' }
  ];

  const { Story } = defineMeta({ title: 'Molecules/CheckboxGroup', component: CheckboxGroup });
</script>

<script lang="ts">
  let selected = $state(['email']);
</script>

<Story name="Playground" args={{ label: 'Notification channels', options: cardOptions, variant: 'card', defaultValue: ['email'], helperText: 'Choose as many as you like.', class: 'bf-checkbox-story-preview' }} />

<Story name="Card choices" asChild>
  <div class="sample">
    <CheckboxGroup label="How should we reach you?" options={cardOptions} variant="card" bind:value={selected} />
    <p>Selected: {selected.join(', ') || 'none'}</p>
  </div>
</Story>

<Story name="Simple list" asChild>
  <div class="sample">
    <CheckboxGroup label="Notification channels" options={simpleOptions} defaultValue={['email']} helperText="Choose as many as you like." />
  </div>
</Story>

<Story name="Horizontal choices" asChild>
  <div class="sample">
    <CheckboxGroup label="Active channels" options={simpleOptions} direction="row" defaultValue={['email', 'push']} />
  </div>
</Story>

<Story name="Validation and disabled" asChild>
  <div class="sample">
    <CheckboxGroup label="Required channels" options={simpleOptions} error="Select at least one channel." />
    <CheckboxGroup label="Locked channels" options={simpleOptions} value={['email']} disabled />
  </div>
</Story>

<style>
  :global(.bf-checkbox-story-preview){max-width:560px}
  .sample{display:grid;gap:20px;max-width:560px;padding:24px;font-family:var(--bf-font-body)}
  .sample p{color:var(--bf-slate-gray);font-size:13px}
</style>
