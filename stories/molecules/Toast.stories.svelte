<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Toast from '../../src/lib/molecules/Toast.svelte';
  import type { ToastItem } from '../../src/lib/molecules/Toast.svelte';

  const palette: ToastItem[] = [
    { id: 'info', title: 'New update', description: 'A new version is available.', variant: 'info', duration: false },
    { id: 'success', title: 'Changes saved', description: 'Your work is up to date.', variant: 'success', duration: false },
    { id: 'warning', title: 'Review needed', description: 'Check the details before continuing.', variant: 'warning', duration: false },
    { id: 'error', title: 'Save failed', description: 'Please retry the action.', variant: 'error', duration: false }
  ];
  const { Story } = defineMeta({ title: 'Molecules/Toast', component: Toast });
</script>

<script lang="ts">
  let notices = $state<ToastItem[]>([
    { id: 'welcome', title: 'Ready to work', description: 'Your workspace is up to date.', variant: 'info' }
  ]);
  let next = 1;
  function show(variant: 'info' | 'success' | 'warning' | 'error') {
    notices = [...notices, {
      id: String(next++),
      title: variant === 'success' ? 'Changes saved' : variant === 'error' ? 'Save failed' : variant === 'warning' ? 'Review needed' : 'New update',
      description: variant === 'error' ? 'Please retry the action.' : 'You can continue working.',
      variant,
      duration: 5000
    }];
  }
</script>

<Story name="Notification variants" asChild>
  <div class="demo">
    <div class="buttons">
      <button type="button" onclick={() => show('info')}>Info</button>
      <button type="button" onclick={() => show('success')}>Success</button>
      <button type="button" onclick={() => show('warning')}>Warning</button>
      <button type="button" onclick={() => show('error')}>Error</button>
    </div>
    <Toast bind:items={notices} />
  </div>
</Story>

<Story name="Severity palette" asChild>
  <div class="demo">
    <p>Each toast uses the same severity palette as Alert.</p>
    <Toast items={palette} position="top-right" />
  </div>
</Story>

<style>
  .demo{padding:24px;font-family:var(--bf-font-body)}
  .buttons{display:flex;gap:8px}
  .buttons button{padding:8px 12px;border:1px solid #dce4dc;border-radius:6px;background:white;cursor:pointer}
</style>
