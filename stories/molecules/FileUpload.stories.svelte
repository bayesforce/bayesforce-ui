<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import FileUpload from '../../src/lib/molecules/FileUpload.svelte';
  const { Story } = defineMeta({ title: 'Molecules/FileUpload', component: FileUpload });
</script>
<script lang="ts">let files = $state([]);</script>
<Story name="Playground" args={{ label: 'Attachments', title: 'Drop files here or browse', subtitle: 'PDF, PNG, or JPG up to 5 MB', accept: '.pdf,image/png,image/jpeg', maxSize: 5242880, multiple: true }} />
<Story name="Selected files" asChild><div class="sample"><FileUpload label="Project files" defaultValue={[{ name: 'Product brief.pdf', size: 983040, status: 'success' }, { name: 'Wireframe.png', size: 434176, status: 'success' }]} accept=".pdf,image/*" /></div></Story>
<style>.sample{max-width:500px;padding:24px}</style>
