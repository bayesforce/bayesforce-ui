<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import LatexText from '../../src/lib/atoms/LatexText.svelte';
  const { Story } = defineMeta({ title: 'Atoms/LatexText', component: LatexText, argTypes: { errorMode: { control: 'select', options: ['fallback','hide','throw'] }, block: { control: 'boolean' }, inline: { control: 'boolean' } } });
</script>
<Story name="Playground" args={{ text: 'Bayes’ theorem: $P(A|B)=\\frac{P(B|A)P(A)}{P(B)}$.' }} />
<Story name="Mixed prose and display math" asChild><div class="examples"><LatexText text={'Posterior probability combines the prior and likelihood. $$P(A|B)=\\frac{P(B|A)P(A)}{P(B)}$$ The denominator normalizes the result.'} /><LatexText math={'\\int_0^1 x^2\\,dx=\\frac{1}{3}'} block /></div></Story>
<Story name="Invalid expression" asChild><div class="examples"><LatexText text={'Valid $E=mc^2$ and malformed $\\invalidMacro{x}$ remain isolated.'} errorMode="fallback" /></div></Story>
<style>.examples { display: grid; gap: 1.2rem; max-width: 650px; padding: 1rem; }</style>
