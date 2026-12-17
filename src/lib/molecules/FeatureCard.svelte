<script lang="ts">
  import Badge from '../atoms/Badges/Badge.svelte';

  let {
    title,
    description,
    eyebrow,
    class: className = ''
  }: {
    title: string;
    description: string;
    eyebrow?: string;
    class?: string;
  } = $props();
</script>

<article class={`bf-feature-card ${className}`}>
  {#if eyebrow}<Badge color="primary" variant="outline">{eyebrow}</Badge>{/if}
  <h3>{title}</h3>
  <p>{description}</p>
</article>

<style>
  .bf-feature-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    min-height: 13rem;
    padding: clamp(1.5rem, 3vw, 2rem);
    border: 1px solid var(--bf-border-gray, #e2e1dd);
    border-radius: 0.375rem;
    background: var(--bf-warm-white, #faf9f6);
    color: var(--bf-graphite, #202124);
    font-family: var(--bf-font-body, sans-serif);
  }

  h3 {
    margin: 0;
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    line-height: 1.25;
    letter-spacing: -0.025em;
  }

  p {
    max-width: 36ch;
    margin: 0;
    color: var(--bf-slate-gray, #62666c);
    font-size: 0.9375rem;
    line-height: 1.6;
  }
</style>
