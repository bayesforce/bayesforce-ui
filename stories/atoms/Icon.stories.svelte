<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import Icon from '../../src/lib/atoms/Icon.svelte';
  import { ICON_CATALOGUE, ICON_CATEGORIES } from '../../src/lib/atoms/iconCatalogue.js';

  const { Story } = defineMeta({
    title: 'Atoms/Icon',
    component: Icon,
    argTypes: {
      name: { control: 'text' },
      size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl', 40, 48] },
      color: { control: 'color' },
      strokeWidth: { control: { type: 'range', min: 1, max: 3, step: 0.25 } },
      interactive: { control: 'boolean' }
    }
  });
</script>

<script lang="ts">
  import type { IconCategory } from '../../src/lib/atoms/iconCatalogue.js';

  let search = $state('');
  let category = $state<IconCategory | 'All'>('All');
  let copied = $state<string>();
  let filtered = $derived(ICON_CATALOGUE.filter((item) =>
    (category === 'All' || item.category === category) &&
    (!search || [item.name, ...item.tags].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())))
  ));

  async function copyIcon(name: string) {
    try {
      await navigator.clipboard.writeText(`<Icon name="${name}" />`);
      copied = name;
      setTimeout(() => { if (copied === name) copied = undefined; }, 2000);
    } catch {
      copied = undefined;
    }
  }
</script>

<Story name="Playground" args={{ name: 'Search', size: 'lg', strokeWidth: 1.75, interactive: false }} />

<Story name="Sizes" asChild>
  <div class="sizes">
    {#each ['xs', 'sm', 'md', 'lg', 'xl'] as size}
      <div class="size-example"><Icon name="Sparkles" size={size as 'xs' | 'sm' | 'md' | 'lg' | 'xl'} /><span>{size}</span></div>
    {/each}
    <div class="size-example"><Icon name="Sparkles" size={48} /><span>48px</span></div>
  </div>
</Story>

<Story name="Color and accessibility" asChild>
  <div class="examples">
    <span><Icon name="Search" size="lg" /> Inherits text color</span>
    <span class="blue"><Icon name="InfoCircle" size="lg" /> Inherits blue</span>
    <span><Icon name="CheckCircle" size="lg" color="#347955" aria-label="Completed" /> Explicit color and label</span>
  </div>
</Story>

<Story name="Icon library" asChild>
  <section class="library">
    <header class="library-header">
      <div>
        <p class="eyebrow">BAYESFORCE ICON LIBRARY</p>
        <h2>Find the right icon.</h2>
        <p class="intro">Search by name or purpose. Select an icon to copy its Svelte usage.</p>
      </div>
      <span class="count">{ICON_CATALOGUE.length} icons</span>
    </header>

    <label class="search">
      <Icon name="Search" size="sm" />
      <input type="search" placeholder="Search icons, actions, or concepts" bind:value={search} />
    </label>

    <div class="categories" aria-label="Icon categories">
      <button type="button" class:active={category === 'All'} onclick={() => category = 'All'}>All</button>
      {#each ICON_CATEGORIES as item}
        <button type="button" class:active={category === item} onclick={() => category = item}>{item}</button>
      {/each}
    </div>

    <div class="results" aria-live="polite">
      <span>Showing {filtered.length} of {ICON_CATALOGUE.length}</span>
      {#if copied}<span class="copied">Copied <code>&lt;Icon name="{copied}" /&gt;</code></span>{/if}
    </div>

    {#if filtered.length}
      <div class="icon-grid">
        {#each filtered as item (item.name)}
          <button class="icon-card" class:just-copied={copied === item.name} type="button" title={`Copy <Icon name="${item.name}" />`} onclick={() => copyIcon(item.name)}>
            <Icon name={item.name} size={28} />
            <span>{item.name}</span>
          </button>
        {/each}
      </div>
    {:else}
      <p class="empty">No icons match this search.</p>
    {/if}
  </section>
</Story>

<style>
  .sizes, .examples { display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; padding: 1rem; }
  .size-example { display: grid; justify-items: center; gap: 0.8rem; color: #303438; }
  .size-example span { color: #62666c; font-size: 0.8rem; }
  .examples span { display: inline-flex; align-items: center; gap: 0.6rem; color: #303438; }
  .examples .blue { color: #4b7699; }
  .library { max-width: 1160px; margin: 0 auto; padding: 2.5rem 1.5rem 4rem; color: #202124; font-family: var(--bf-font-body, sans-serif); }
  .library-header { display: flex; align-items: start; justify-content: space-between; gap: 1rem; margin-bottom: 1.8rem; }
  .eyebrow { margin: 0 0 0.7rem; color: #62666c; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.13em; }
  h2 { margin: 0; font-size: clamp(1.8rem, 3vw, 2.5rem); line-height: 1.15; letter-spacing: -0.04em; }
  .intro { margin: 0.7rem 0 0; color: #62666c; font-size: 0.95rem; }
  .count { flex: none; padding: 0.5rem 0.75rem; border: 1px solid #e2e3e0; border-radius: 999px; color: #555b60; font-size: 0.75rem; font-weight: 600; }
  .search { display: flex; align-items: center; gap: 0.7rem; width: 100%; max-width: 560px; padding: 0.75rem 0.9rem; border: 1px solid #dfe2e0; border-radius: 10px; background: #fff; color: #62666c; }
  .search:focus-within { border-color: #62686d; box-shadow: 0 0 0 3px #f3f4f3; }
  .search input { width: 100%; border: 0; outline: 0; background: transparent; color: #202124; font: inherit; font-size: 0.9rem; }
  .categories { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-top: 1.15rem; }
  .categories button { padding: 0.47rem 0.75rem; border: 1px solid #e2e3e0; border-radius: 999px; background: #fff; color: #555b60; font: inherit; font-size: 0.75rem; cursor: pointer; }
  .categories button:hover { border-color: #aeb4b1; }
  .categories button.active { border-color: #303438; background: #303438; color: #fff; }
  .results { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3rem; color: #62666c; font-size: 0.78rem; }
  .copied { color: #2c6548; }
  .copied code { font-family: ui-monospace, monospace; }
  .icon-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 0.7rem; }
  .icon-card { display: flex; min-height: 105px; flex-direction: column; align-items: center; justify-content: center; gap: 0.7rem; padding: 0.8rem; border: 1px solid #e7e7e4; border-radius: 11px; background: #fff; color: #303438; cursor: pointer; font: inherit; }
  .icon-card span { max-width: 100%; overflow-wrap: anywhere; font-size: 0.74rem; }
  .icon-card:hover, .icon-card:focus-visible { border-color: #89938e; background: #f9faf9; outline: none; }
  .icon-card.just-copied { border-color: #88b59b; background: #f1f7f3; }
  .empty { padding: 3rem; border: 1px dashed #dfe2e0; border-radius: 11px; color: #62666c; text-align: center; }
</style>
