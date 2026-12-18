<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ImagePreviewInput from '../../src/lib/molecules/ImagePreviewInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ImagePreviewInput', component: ImagePreviewInput });
</script>
<script lang="ts">let image = $state<File | string | null>('/brand/chat/analytics.jpg');</script>
<Story name="Upload state" asChild><div class="sample"><ImagePreviewInput label="Cover image" helperText="Choose a clear, high resolution image." width={280} height={170} /></div></Story>
<Story name="Preview and actions" asChild><div class="sample"><ImagePreviewInput label="Dashboard preview" bind:value={image} width={280} height={170} /><p>{image ? 'Image selected' : 'No image selected'}</p></div></Story>
<style>.sample{display:grid;gap:12px;max-width:390px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
