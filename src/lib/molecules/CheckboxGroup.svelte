<script lang="ts">
  import Checkbox from '../atoms/Checkbox.svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type ChoiceOption = { value: string; label: string; description?: string; disabled?: boolean; icon?: IconName };
  let { options = [], defaultValue = [], value = $bindable(defaultValue), name, label, helperText, error, disabled = false, direction = 'column', variant = 'default', onValueChange, class: className = '' }: {
    options?: ChoiceOption[]; value?: string[]; defaultValue?: string[]; name?: string; label?: string; helperText?: string; error?: string | boolean;
    disabled?: boolean; direction?: 'row' | 'column'; variant?: 'default' | 'card'; onValueChange?: (value: string[]) => void; class?: string;
  } = $props();

  let messageId = $props.id();
  function change(option: ChoiceOption, checked: boolean) {
    if (disabled || option.disabled) return;
    value = checked ? [...value, option.value] : value.filter((item) => item !== option.value);
    onValueChange?.(value);
  }
</script>

<fieldset class={`bf-choice-group bf-choice-group--${variant} bf-choice-group--${direction} ${className}`} disabled={disabled}>
  {#if label}<legend>{label}</legend>{/if}
  <div class="bf-choice-group__items">
    {#each options as option (option.value)}
      <div class="bf-choice-group__item" class:bf-choice-group__item--selected={value.includes(option.value)}>
        {#if option.icon}<Icon name={option.icon} size="md" />{/if}
        <div class="bf-choice-group__copy">
          <Checkbox name={name} value={option.value} label={option.label} checked={value.includes(option.value)} disabled={disabled || option.disabled} aria-invalid={!!error} aria-describedby={error && typeof error === 'string' ? messageId : undefined} onCheckedChange={(checked) => change(option, checked)} />
          {#if option.description}<small>{option.description}</small>{/if}
        </div>
      </div>
    {/each}
  </div>
  {#if error && typeof error === 'string'}<p id={messageId} class="bf-choice-group__error">{error}</p>{:else if helperText}<p class="bf-choice-group__help">{helperText}</p>{/if}
</fieldset>
