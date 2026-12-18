<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import CodeDisplay from '../../src/lib/molecules/CodeDisplay.svelte';

  const demo = `import { createClient } from '@bayesforce/sdk';

export async function loadPortfolio(investorId: string) {
  const client = createClient();
  const portfolio = await client.portfolios.get(investorId);
  return portfolio.positions;
}`;

  const diff = `// Normalize portfolio risk before display
- const risk = rawScore * 100;
- return risk.toFixed(0);
+ const risk = Math.min(100, Math.max(0, rawScore * 100));
+ return risk.toFixed(1);`;

  const logs = `1. Fetching portfolio positions
2. Grouping holdings by sector
3. Warning: one asset has stale pricing data
4. Error: valuation could not be completed
5. Fallback: showing the last verified valuation`;

  const educational = `function calculateExposure(position: number, total: number): number {
  if (total === 0) {
    throw new Error('Total portfolio value cannot be zero');
  }
  return position / total;
}`;

  const longLine = `export function describePosition(position: Position) {
  return formatPosition(position.symbol, position.quantity, position.marketValue, { currency: position.currency, includeTimestamp: true, includeSource: true });
}`;

  const { Story } = defineMeta({
    title: 'Molecules/CodeDisplay',
    component: CodeDisplay,
    argTypes: {
      language: { control: 'select', options: ['typescript', 'javascript', 'python', 'sql', 'json', 'rust', 'bash', 'css', 'html'] },
      variant: { control: 'select', options: ['dark', 'light', 'minimal'] },
      syntaxHighlight: { control: 'boolean' },
      diffMode: { control: 'boolean' },
      wrapLines: { control: 'boolean' },
      showLineNumbers: { control: 'boolean' },
      showCopy: { control: 'boolean' },
      showLanguageBadge: { control: 'boolean' },
      startingLineNumber: { control: 'number' },
      maxHeight: { control: 'number' }
    }
  });
</script>

<Story name="Playground" args={{ code: demo, filename: 'src/portfolio/load.ts', language: 'typescript', variant: 'dark', syntaxHighlight: true, startingLineNumber: 1, showLineNumbers: true, showCopy: true, showLanguageBadge: true }} />

<Story name="Inline diff" asChild><div class="frame"><CodeDisplay code={diff} filename="src/risk/normalize.ts" language="typescript" diffMode /></div></Story>

<Story name="Multicolor line highlights" asChild><div class="frame"><CodeDisplay code={logs} filename="logs/valuation.log" language="text" syntaxHighlight={false} highlightLines={[{ line: 1, color: 'blue' }, { line: 2, color: 'grey' }, { line: 3, color: 'yellow' }, { line: 4, color: 'red' }, { line: 5, color: 'green' }]} /></div></Story>

<Story name="Educational focus" asChild><div class="frame"><CodeDisplay code={educational} filename="src/portfolio/exposure.ts" language="typescript" variant="light" startingLineNumber={145} focusLines={[146, 147, 149]} highlightLines={[{ line: 146, color: 'yellow', note: 'Guard against division by zero before calculating exposure.' }, { line: 149, color: 'green', note: 'Return the position as a fraction of total portfolio value.' }]} /></div></Story>

<Story name="Wrapped long line" asChild><div class="narrow-frame"><CodeDisplay code={longLine} filename="src/portfolio/describe.ts" language="typescript" /></div></Story>

<style>.frame { max-width: 780px; padding: 1.5rem; }.narrow-frame { max-width: 480px; padding: 1.5rem; }</style>
