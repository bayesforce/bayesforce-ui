<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import TextEditor from '../../src/lib/organisms/TextEditor.svelte';
  const { Story } = defineMeta({ title: 'Organisms/TextEditor', component: TextEditor });
</script>
<script lang="ts">
  let value = $state('<h1>Working notes</h1><p>Draft a clear account of the product decision, then share it with the team.</p><h2>What we learned</h2><p>Focus on the evidence that changes the next step.</p>');
  let published = $state('');
</script>
<Story name="Document workspace" asChild><div class="demo"><TextEditor bind:value showOutline onPublish={(html) => published = html} /><p>Draft: {value.length} characters {published ? '· Published' : ''}</p></div></Story>
<Story name="Read only document" args={{ value: '<h2>Release notes</h2><p>Review the new product experience.</p>', readOnly: true, showToolbar: false, showWordCount: false }} />
<style>.demo{max-width:900px;padding:24px;font-family:var(--bf-font-body)}.demo p{font-size:11px;color:#536158}</style>
