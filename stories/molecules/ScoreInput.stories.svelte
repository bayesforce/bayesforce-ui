<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import ScoreInput from '../../src/lib/molecules/ScoreInput.svelte';
  const { Story } = defineMeta({ title: 'Molecules/ScoreInput', component: ScoreInput });
</script>
<script lang="ts">let score = $state<number | undefined>(3);</script>

<Story name="Playground" args={{ grades: 5, value: 3, variant: 'stars' }} />
<Story name="Styles" asChild><div class="examples"><ScoreInput value={3} variant="boxes" /><ScoreInput value={4} variant="stars" /><ScoreInput value={2} variant="pills" /></div></Story>
<Story name="Bound score" asChild><div class="examples"><ScoreInput bind:value={score} variant="stars" onValueChange={(next) => score = next} /><output>Score: {score ?? 'none'}</output></div></Story>

<style>.examples { display: grid; justify-items: start; gap: 1.3rem; max-width: 420px; padding: 1rem; }</style>
