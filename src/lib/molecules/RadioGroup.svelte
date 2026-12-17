<script lang="ts">
  import Radio from '../atoms/Radio.svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { ChoiceOption } from './CheckboxGroup.svelte';

  let { options = [], value = $bindable(''), name, label, helperText, error, disabled = false, direction = 'column', variant = 'default', onValueChange, class: className = '' }: {
    options?: ChoiceOption[]; value?: string; defaultValue?: string; name?: string; label?: string; helperText?: string; error?: string | boolean;
    disabled?: boolean; direction?: 'row' | 'column'; variant?: 'default' | 'card'; onValueChange?: (value: string) => void; class?: string;
  } = $props();

  let messageId = $props.id();
  function change(option: ChoiceOption) {
    if (disabled || option.disabled) return;
    value = option.value;
    onValueChange?.(value);
  }
</script>

<fieldset class={`bf-choice-group bf-choice-group--${variant} bf-choice-group--${direction} ${className}`} disabled={disabled}>
  {#if label}<legend>{label}</legend>{/if}
  <div class="bf-choice-group__items" role="radiogroup" aria-label={label}>
    {#each options as option (option.value)}
      <div class="bf-choice-group__item" class:bf-choice-group__item--selected={value === option.value}>
        {#if option.icon}<Icon name={option.icon} size="md" />{/if}
        <div class="bf-choice-group__copy">
          <Radio name={name} value={option.value} label={option.label} checked={value === option.value} disabled={disabled || option.disabled} aria-invalid={!!error} aria-describedby={error && typeof error === 'string' ? messageId : undefined} onCheckedChange={() => change(option)} />
          {#if option.description}<small>{option.description}</small>{/if}
        </div>
      </div>
    {/each}
  </div>
  {#if error && typeof error === 'string'}<p id={messageId} class="bf-choice-group__error">{error}</p>{:else if helperText}<p class="bf-choice-group__help">{helperText}</p>{/if}
</fieldset>
