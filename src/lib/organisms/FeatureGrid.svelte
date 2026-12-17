<script lang="ts">
  import FeatureCard from '../molecules/FeatureCard.svelte';

  export type Feature = {
    title: string;
    description: string;
    eyebrow?: string;
  };

  let {
    heading,
    description,
    features,
    class: className = ''
  }: {
    heading: string;
    description?: string;
    features: Feature[];
    class?: string;
  } = $props();
</script>

<section class={`bf-feature-grid ${className}`} aria-label={heading}>
  <header>
    <h2>{heading}</h2>
    {#if description}<p>{description}</p>{/if}
  </header>
  <div class="bf-feature-grid__items">
    {#each features as feature}
      <FeatureCard {...feature} />
    {/each}
  </div>
</section>

<style>
  .bf-feature-grid {
    display: grid;
    gap: clamp(2rem, 5vw, 3.5rem);
    font-family: var(--bf-font-body, sans-serif);
    color: var(--bf-graphite, #202124);
  }

  header {
    max-width: 52rem;
  }

  h2 {
    margin: 0;
    font-size: clamp(2rem, 4vw, 3.5rem);
    line-height: 1.1;
    letter-spacing: -0.04em;
  }

  p {
    max-width: 58ch;
    margin: 1rem 0 0;
    color: var(--bf-slate-gray, #62666c);
    font-size: 1rem;
    line-height: 1.6;
  }

  .bf-feature-grid__items {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
    gap: 1rem;
  }
</style>
