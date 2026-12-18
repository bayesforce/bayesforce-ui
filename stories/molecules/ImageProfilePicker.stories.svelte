<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ImageProfilePicker from '../../src/lib/molecules/ImageProfilePicker.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ImageProfilePicker', component: ImageProfilePicker, argTypes: { variant: { control: 'select', options: ['default', 'compact'] } } });
</script>
<script lang="ts">let photo = $state<File | string | null>('/brand/chat/sarah.jpg');</script>
<Story name="Playground" args={{ fullName: 'Sarah Chen', label: 'Profile photo', helperText: 'Upload an image and adjust the crop before saving.', variant: 'default' }} />
<Story name="Existing photo" asChild><div class="sample"><ImageProfilePicker fullName="Sarah Chen" label="Your photo" bind:value={photo} /><p>{photo ? 'Photo selected' : 'No photo selected'}</p></div></Story>
<Story name="Compact" asChild><div class="sample"><ImageProfilePicker fullName="Marcus Vance" variant="compact" defaultValue="/brand/chat/marcus.jpg" /></div></Story>
<style>.sample{display:grid;gap:13px;max-width:440px;padding:24px;font-family:var(--bf-font-body)}.sample p{margin:0;color:var(--bf-slate-gray);font-size:12px}</style>
