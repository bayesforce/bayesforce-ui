<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Alert from '../../src/lib/molecules/Alert.svelte';
  const { Story } = defineMeta({ title: 'Molecules/Alert', component: Alert });
</script>
<script lang="ts">let actionMessage = $state('');</script>
<Story name="Playground" args={{ title: 'Workspace updated', description: 'Your changes have been saved.', severity: 'success', variant: 'subtle', closeable: true }} />
<Story name="Severities" asChild><div class="sample"><Alert severity="info" title="New information" description="A new report is available." /><Alert severity="success" title="Saved" description="Your changes are ready." /><Alert severity="warning" title="Review required" description="Check the remaining fields." /><Alert severity="error" title="Could not save" description="Try again in a moment." /></div></Story>
<Story name="Action and dismissal" asChild><div class="sample"><Alert title="Update available" description="A newer version is ready to install." action="View update" onAction={() => actionMessage = 'Update opened'} closeable />{#if actionMessage}<p>{actionMessage}</p>{/if}</div></Story>
<style>.sample{display:grid;gap:12px;max-width:620px;padding:24px;font-family:var(--bf-font-body)}.sample p{font-size:13px}</style>
