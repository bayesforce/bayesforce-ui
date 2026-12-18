<script lang="ts">
  import Radio from '../atoms/Radio.svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { ChoiceOption, CheckboxGroupClassNames } from './CheckboxGroup.svelte';
  export type RadioGroupClassNames = CheckboxGroupClassNames;

  let {
    options = [], defaultValue = '', value = $bindable(defaultValue), name, label,
    helperText, error, disabled = false, direction = 'column', variant = 'default',
    onValueChange, class: className = '', classNames = {}
  }: {
    options?: ChoiceOption[];
    value?: string;
    defaultValue?: string;
    name?: string;
    label?: string;
    helperText?: string;
    error?: string | boolean;
    disabled?: boolean;
    direction?: 'row' | 'column';
    variant?: 'default' | 'card';
    onValueChange?: (value: string) => void;
    class?: string;
    classNames?: RadioGroupClassNames;
  } = $props();

  const groupId = $props.id();
  const messageId = `${groupId}-message`;
  let hasMessage = $derived((typeof error === 'string' && !!error) || (!!helperText && !error));

  function change(option: ChoiceOption) {
    if (disabled || option.disabled || value === option.value) return;
    value = option.value;
    onValueChange?.(value);
  }
</script>

<fieldset class={`bf-choice-group bf-radio-group bf-choice-group--${variant} bf-choice-group--${direction} ${className}`} disabled={disabled} aria-describedby={hasMessage ? messageId : undefined}>
  {#if label}<legend class={classNames.label ?? ''}>{label}</legend>{/if}
  <div class={`bf-choice-group__items ${classNames.items ?? ''}`}>
    {#each options as option (option.value)}
      {@const selected = value === option.value}
      {@const unavailable = disabled || !!option.disabled}
      {#if variant === 'card'}
        <label class={`bf-choice-group__item bf-choice-group__card ${selected ? 'bf-choice-group__item--selected' : ''} ${unavailable ? 'bf-choice-group__item--disabled' : ''} ${classNames.item ?? ''} ${classNames.card ?? ''}`}>
          <input type="radio" name={name ?? groupId} value={option.value} checked={selected} disabled={unavailable} aria-invalid={!!error} aria-describedby={hasMessage ? messageId : undefined} onchange={() => change(option)} />
          <span class="bf-choice-group__card-copy">
            <span class={`bf-choice-group__card-title ${classNames.title ?? ''}`}>
              {#if option.icon}<span class="bf-choice-group__icon"><Icon name={option.icon} size="sm" /></span>{/if}
              <strong>{option.label}</strong>
            </span>
            {#if option.description}<small class={classNames.description ?? ''}>{option.description}</small>{/if}
          </span>
        </label>
      {:else}
        <div class={`bf-choice-group__item ${unavailable ? 'bf-choice-group__item--disabled' : ''} ${classNames.item ?? ''}`}>
          <Radio name={name ?? groupId} value={option.value} label={option.label} checked={selected} disabled={unavailable} aria-invalid={!!error} aria-describedby={hasMessage ? messageId : undefined} onCheckedChange={() => change(option)} />
          {#if option.description}<small class={`bf-choice-group__description ${classNames.description ?? ''}`}>{option.description}</small>{/if}
        </div>
      {/if}
    {/each}
  </div>
  {#if error && typeof error === 'string'}<p id={messageId} class={`bf-choice-group__error ${classNames.error ?? ''}`}>{error}</p>
  {:else if helperText && !error}<p id={messageId} class={`bf-choice-group__help ${classNames.helper ?? ''}`}>{helperText}</p>{/if}
</fieldset>
