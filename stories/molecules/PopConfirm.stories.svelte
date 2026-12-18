<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import PopConfirm from '../../src/lib/molecules/PopConfirm.svelte';
  import Button from '../../src/lib/atoms/Button.svelte';
  const { Story } = defineMeta({ title: 'Molecules/PopConfirm', component: PopConfirm });
</script>
<script lang="ts">let result = $state('No action yet');</script>
<Story name="Delete confirmation" asChild><div class="sample"><PopConfirm title="Delete this item?" description="This action cannot be undone." okText="Delete" severity="danger" onConfirm={() => result = 'Item deleted'} onCancel={() => result = 'Deletion cancelled'}><Button variant="outline">Delete item</Button></PopConfirm><p>{result}</p></div></Story>
<Story name="Informational confirmation" asChild><div class="sample"><PopConfirm title="Reset preferences?" description="You can set them again later." okText="Reset" onConfirm={() => result = 'Preferences reset'}><Button variant="outline">Reset preferences</Button></PopConfirm></div></Story>
<style>.sample{display:grid;justify-items:start;gap:16px;min-height:250px;padding:80px;font-family:var(--bf-font-body)}.sample p{font-size:13px;color:var(--bf-slate-gray)}</style>
