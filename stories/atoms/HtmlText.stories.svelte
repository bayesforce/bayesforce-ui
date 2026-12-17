<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import HtmlText from '../../src/lib/atoms/HtmlText.svelte';
  const { Story } = defineMeta({ title: 'Atoms/HtmlText', component: HtmlText, argTypes: { as: { control: 'select', options: ['div','span','article','section'] }, size: { control: 'select', options: ['xs','sm','md','lg','xl'] }, enableLatex: { control: 'boolean' } } });
</script>
<Story name="Playground" args={{ html: '<p><strong>Build with clarity.</strong> Format copy with <em>emphasis</em>, <a href="https://example.com">links</a>, and <code>code</code>.</p>', size: 'md', enableLatex: true }} />
<Story name="Rich content and math" asChild><div class="examples"><HtmlText html={'<h3>Model notes</h3><p>Bayes’ rule is $P(A|B)=\\frac{P(B|A)P(A)}{P(B)}$.</p><ul><li>Readable prose</li><li>Inline mathematics</li></ul>'} /></div></Story>
<Story name="Sanitization and truncation" asChild><div class="examples"><HtmlText html={'<p>Trusted <strong>formatting</strong>, with unsafe <script>alert(1)</script> scripts removed.</p>'} /><HtmlText html={'<p>A longer <strong>formatted description</strong> is shortened to fit the available space while keeping the surrounding markup intact.</p>'} truncate={44} /></div></Story>
<style>.examples { display: grid; gap: 1rem; max-width: 620px; padding: 1rem; }</style>
