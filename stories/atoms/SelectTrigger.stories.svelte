<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import SelectTrigger from '../../src/lib/atoms/SelectTrigger.svelte';
  const { Story } = defineMeta({ title: 'Atoms/SelectTrigger', component: SelectTrigger });
</script>
<Story name="States" asChild><div class="sample"><SelectTrigger label="Empty" placeholder="Choose an option" /><SelectTrigger label="Selected" display="Design team" prefixIcon="UserGroup" clearable /><SelectTrigger label="Disabled" placeholder="Unavailable" disabled /><SelectTrigger label="Validation" placeholder="Choose an option" error="A selection is required." /></div></Story>
<style>.sample{display:grid;gap:18px;max-width:360px;padding:24px}</style>
