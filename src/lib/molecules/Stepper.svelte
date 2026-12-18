<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type StepItem = { title: string | Snippet; description?: string; icon?: IconName; error?: boolean };
  let { steps, activeStep = $bindable(0), orientation = 'horizontal', onStepClick, class: className = '' }: {
    steps: StepItem[]; activeStep?: number; orientation?: 'horizontal' | 'vertical'; onStepClick?: (index: number) => void; class?: string;
  } = $props();
  function select(index: number) { if (onStepClick) { activeStep = index; onStepClick(index); } }
</script>

<div class={`bf-stepper bf-stepper--${orientation} ${className}`} role="list">
  {#each steps as step, index}
    <div class="bf-stepper__step" class:bf-stepper__step--active={index === activeStep} class:bf-stepper__step--complete={index < activeStep} class:bf-stepper__step--error={step.error} role="listitem">
      {#if onStepClick}
        <button class="bf-stepper__head" type="button" aria-current={index === activeStep ? 'step' : undefined} onclick={() => select(index)}>
          <span class="bf-stepper__marker">{#if step.error}<Icon name="CancelCircle" size="sm" />{:else if index < activeStep}<Icon name="Check" size="sm" />{:else if step.icon}<Icon name={step.icon} size="sm" />{:else}{index + 1}{/if}</span>
          <span class="bf-stepper__copy"><strong>{#if typeof step.title === 'string'}{step.title}{:else}{@render step.title()}{/if}</strong>{#if step.description}<small>{step.description}</small>{/if}</span>
        </button>
      {:else}
        <div class="bf-stepper__head" aria-current={index === activeStep ? 'step' : undefined}>
          <span class="bf-stepper__marker">{#if step.error}<Icon name="CancelCircle" size="sm" />{:else if index < activeStep}<Icon name="Check" size="sm" />{:else if step.icon}<Icon name={step.icon} size="sm" />{:else}{index + 1}{/if}</span>
          <span class="bf-stepper__copy"><strong>{#if typeof step.title === 'string'}{step.title}{:else}{@render step.title()}{/if}</strong>{#if step.description}<small>{step.description}</small>{/if}</span>
        </div>
      {/if}
      {#if index < steps.length - 1}<span class="bf-stepper__connector" aria-hidden="true"></span>{/if}
    </div>
  {/each}
</div>
