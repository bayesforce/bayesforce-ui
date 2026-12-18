<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Textarea from '../../src/lib/atoms/Textarea.svelte';
  const { Story } = defineMeta({ title: 'Atoms/Textarea', component: Textarea });
</script>

<Story name="Playground" args={{ placeholder: 'Write a note', maxlength: 240, showCount: true }} />
<Story name="States" asChild><div class="examples"><Textarea aria-label="Default note" placeholder="Default" /><Textarea aria-label="Short note" value="A short note" showCount maxlength={80} /><Textarea aria-label="Required note" placeholder="Required" error /></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
