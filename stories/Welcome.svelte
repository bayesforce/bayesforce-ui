<script lang="ts">
  import { Badge, Button, FeatureCard, FeatureGrid, Icon } from '../src/lib';

  const examples = [
    {
      eyebrow: '01',
      title: 'Start with a clear action',
      description: 'Give the primary step a visible place in the interface.'
    },
    {
      eyebrow: '02',
      title: 'Explain the value',
      description: 'Pair a short heading with the context a person needs.'
    }
  ];
</script>

<div class="welcome">
  <div class="shell">
    <header class="masthead">
      <div class="identity"><img src="/brand/bayesforce-wordmark.svg" alt="Bayesforce" /><span class="slash">/</span><span>UI</span></div>
      <span class="package-name">@bayesforce/ui</span>
    </header>

    <main>
      <section class="intro" aria-labelledby="welcome-title">
        <p class="eyebrow">Component library · Svelte</p>
        <h1 id="welcome-title">Build familiar interfaces<br />with a shared foundation<span class="period">.</span></h1>
        <p class="lead">Bayesforce UI brings our design tokens and reusable components into one package for the Bayesforce products. Use this catalog to see each component in context, explore its states, and choose the right level of composition.</p>
        <div class="intro-actions">
          <a class="primary-link" href="/?path=/story/atoms-button--primary" target="_top">Explore components <Icon name="ArrowUpRight" size={14} /></a>
          <span>DM Sans · shared color tokens · Svelte 5</span>
        </div>
      </section>

      <section class="levels" aria-labelledby="levels-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">How the library is organized</p>
            <h2 id="levels-title">Three levels of composition</h2>
          </div>
          <p>Start with the smallest useful piece. Combine pieces when they form a repeatable pattern.</p>
        </div>

        <div class="level-list">
          <article class="level">
            <div class="level-copy">
              <span class="number">01 / Foundation</span>
              <h3>Atoms</h3>
              <p>Single purpose elements with consistent styling and behavior. A Button expresses an action; a Badge gives a compact status or label.</p>
              <a href="/?path=/story/atoms-button--primary" target="_top">Browse atoms <Icon name="ArrowUpRight" size={14} /></a>
            </div>
            <div class="level-example atom-example" aria-label="Button and badge examples">
              <Badge color="primary" variant="subtle">New</Badge>
              <Button>Continue</Button>
            </div>
          </article>

          <article class="level">
            <div class="level-copy">
              <span class="number">02 / Pattern</span>
              <h3>Molecules</h3>
              <p>Small combinations that solve a recurring task. FeatureCard brings a label, heading, and explanation into one reusable unit.</p>
              <a href="/?path=/story/molecules-featurecard--with-eyebrow" target="_top">Browse molecules <Icon name="ArrowUpRight" size={14} /></a>
            </div>
            <div class="level-example card-example">
              <FeatureCard eyebrow="In focus" title="Make the next step clear" description="Show the detail that helps someone move forward." />
            </div>
          </article>

          <article class="level">
            <div class="level-copy">
              <span class="number">03 / Section</span>
              <h3>Organisms</h3>
              <p>Larger sections that arrange smaller components into a complete experience. FeatureGrid gives several cards a heading, context, and responsive layout.</p>
              <a href="/?path=/story/organisms-featuregrid--three-features" target="_top">Browse organisms <Icon name="ArrowUpRight" size={14} /></a>
            </div>
            <div class="level-example grid-example">
              <FeatureGrid heading="A clearer way forward" features={examples} />
            </div>
          </article>
        </div>
      </section>

      <section class="use" aria-labelledby="use-title">
        <div>
          <p class="eyebrow">Getting started</p>
          <h2 id="use-title">Use the package in a product</h2>
          <p>Import the shared stylesheet once, then bring in the components you need. The stylesheet supplies the font and color tokens used throughout this catalog.</p>
        </div>
        <pre><code>import '@bayesforce/ui/styles.css';
import { Button } from '@bayesforce/ui';</code></pre>
      </section>
    </main>

    <footer><span>Bayesforce UI</span><span>Designed to grow with the products.</span></footer>
  </div>
</div>

<style>
  .welcome {
    min-height: 100vh;
    background: var(--bf-warm-white, #fdfdfc);
    color: var(--bf-graphite, #202124);
    font-family: var(--bf-font-body, sans-serif);
  }

  .shell { max-width: 1200px; margin: 0 auto; padding: 0 clamp(1.25rem, 5vw, 4rem); }
  .masthead { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 5.5rem; border-bottom: 1px solid var(--bf-border-gray); }
  .identity { display: flex; align-items: center; gap: 0.65rem; font-size: 1rem; }
  .identity img { display: block; width: 7.2rem; height: auto; }
  .identity > span:last-child, .slash, .package-name { color: var(--bf-slate-gray); }
  .package-name { font-size: 0.8rem; font-weight: 600; }
  .intro { padding: clamp(4.5rem, 9vw, 8rem) 0 clamp(4rem, 8vw, 7rem); max-width: 960px; }
  .eyebrow, .number { margin: 0; color: var(--bf-graphite); font-size: 0.72rem; font-weight: 800; letter-spacing: 0.13em; text-transform: uppercase; }
  h1, h2, h3, p { margin-top: 0; }
  h1 { margin: 1.4rem 0 1.6rem; font-size: clamp(2.8rem, 6.2vw, 5.7rem); line-height: 1.04; letter-spacing: -0.055em; font-weight: 700; }
  .period { color: var(--bf-signal-red); }
  .lead { max-width: 680px; color: var(--bf-slate-gray); font-size: clamp(1rem, 1.7vw, 1.2rem); line-height: 1.7; }
  .intro-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; margin-top: 2rem; }
  .intro-actions > span { color: var(--bf-slate-gray); font-size: 0.8rem; }
  .primary-link { display: inline-flex; align-items: center; gap: 1.5rem; padding: 0.85rem 1.15rem; background: var(--bf-graphite); color: white; border-radius: 0.25rem; font-size: 0.9rem; font-weight: 700; text-decoration: none; }
  .primary-link:hover { background: var(--bf-graphite-hover); }
  a:focus-visible { outline: 2px solid var(--bf-graphite); outline-offset: 3px; }
  .levels { padding-bottom: 5rem; }
  .section-heading { display: flex; justify-content: space-between; align-items: end; gap: 2rem; margin-bottom: 2rem; }
  .section-heading h2, .use h2 { margin: 0.65rem 0 0; font-size: clamp(1.9rem, 3vw, 2.7rem); line-height: 1.15; letter-spacing: -0.045em; }
  .section-heading > p { max-width: 320px; margin: 0; color: var(--bf-slate-gray); font-size: 0.9rem; line-height: 1.6; }
  .level-list { display: grid; gap: 1px; border: 1px solid var(--bf-border-gray); background: var(--bf-border-gray); }
  .level { display: grid; grid-template-columns: minmax(260px, 0.9fr) minmax(0, 1.1fr); background: white; }
  .level-copy { padding: clamp(1.5rem, 3vw, 2.5rem); }
  .level-copy h3 { margin: 0.75rem 0; font-size: 1.65rem; letter-spacing: -0.035em; }
  .level-copy p { max-width: 40ch; color: var(--bf-slate-gray); font-size: 0.9rem; line-height: 1.65; }
  .level-copy a { display: inline-flex; gap: 0.5rem; margin-top: 0.5rem; color: var(--bf-graphite); font-size: 0.85rem; font-weight: 700; text-decoration: none; }
  .level-copy a:hover { text-decoration: underline; }
  .level-example { min-width: 0; display: flex; align-items: center; justify-content: center; gap: 1rem; padding: 1.5rem; border-left: 1px solid var(--bf-border-gray); background: var(--bf-surface-ivory); }
  .card-example :global(.bf-feature-card) { width: min(100%, 350px); min-height: 0; }
  .grid-example :global(.bf-feature-grid) { width: 100%; max-width: 530px; gap: 1rem; }
  .grid-example :global(.bf-feature-grid h2) { font-size: 1.25rem; }
  .grid-example :global(.bf-feature-card) { min-height: 0; padding: 1rem; gap: 0.6rem; }
  .grid-example :global(.bf-feature-card h3) { font-size: 1rem; }
  .grid-example :global(.bf-feature-card p) { font-size: 0.8rem; }
  .use { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 2rem; padding: 3rem; background: var(--bf-graphite); color: white; }
  .use p:not(.eyebrow) { max-width: 55ch; margin: 1rem 0 0; color: #c4c7c8; font-size: 0.9rem; line-height: 1.65; }
  .use pre { min-width: 0; overflow-x: auto; margin: 0; padding: 1.5rem; border: 1px solid #515356; border-radius: 0.25rem; color: #f6f5f2; font: 0.8rem/1.9 ui-monospace, SFMono-Regular, Consolas, monospace; }
  footer { display: flex; justify-content: space-between; gap: 1rem; padding: 2rem 0; color: var(--bf-slate-gray); font-size: 0.75rem; }
  @media (max-width: 760px) {
    .section-heading { display: block; }
    .section-heading > p { margin-top: 1rem; }
    .level { grid-template-columns: 1fr; }
    .level-example { border-left: 0; border-top: 1px solid var(--bf-border-gray); }
    .use { grid-template-columns: 1fr; padding: 2rem 1.5rem; }
  }
</style>
