<script lang="ts">
  import Checkbox from '../atoms/Checkbox.svelte';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';

  export type ChoiceOption = { value: string; label: string; description?: string; disabled?: boolean; icon?: IconName };
  export type CheckboxGroupClassNames = {
    label?: string;
    items?: string;
    item?: string;
    card?: string;
    title?: string;
    description?: string;
    helper?: string;
    error?: string;
  };

  let {
    options = [], defaultValue = [], value = $bindable(defaultValue), name, label,
    helperText, error, disabled = false, direction = 'column', variant = 'default',
    onValueChange, class: className = '', classNames = {}
  }: {
    options?: ChoiceOption[];
    value?: string[];
    defaultValue?: string[];
    name?: string;
    label?: string;
    helperText?: string;
    error?: string | boolean;
    disabled?: boolean;
    direction?: 'row' | 'column';
    variant?: 'default' | 'card';
    onValueChange?: (value: string[]) => void;
    class?: string;
    classNames?: CheckboxGroupClassNames;
  } = $props();

  const messageId = $props.id();
  let hasMessage = $derived((typeof error === 'string' && !!error) || (!!helperText && !error));

  function change(option: ChoiceOption, checked: boolean) {
    if (disabled || option.disabled) return;
    const next = new Set(value);
    checked ? next.add(option.value) : next.delete(option.value);
    value = [...next];
    onValueChange?.(value);
  }
</script>

<fieldset class={`bf-choice-group bf-choice-group--${variant} bf-choice-group--${direction} ${className}`} disabled={disabled} aria-describedby={hasMessage ? messageId : undefined}>
  {#if label}<legend class={classNames.label ?? ''}>{label}</legend>{/if}
  <div class={`bf-choice-group__items ${classNames.items ?? ''}`}>
    {#each options as option (option.value)}
      {@const selected = value.includes(option.value)}
      {@const unavailable = disabled || !!option.disabled}
      {#if variant === 'card'}
        <label class={`bf-choice-group__item bf-choice-group__card ${selected ? 'bf-choice-group__item--selected' : ''} ${unavailable ? 'bf-choice-group__item--disabled' : ''} ${classNames.item ?? ''} ${classNames.card ?? ''}`}>
          <input type="checkbox" {name} value={option.value} checked={selected} disabled={unavailable} aria-invalid={!!error} aria-describedby={hasMessage ? messageId : undefined} onchange={(event) => change(option, event.currentTarget.checked)} />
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
          <Checkbox {name} value={option.value} label={option.label} checked={selected} disabled={unavailable} aria-invalid={!!error} aria-describedby={hasMessage ? messageId : undefined} onCheckedChange={(checked) => change(option, checked)} />
          {#if option.description}<small class={`bf-choice-group__description ${classNames.description ?? ''}`}>{option.description}</small>{/if}
        </div>
      {/if}
    {/each}
  </div>
  {#if error && typeof error === 'string'}<p id={messageId} class={`bf-choice-group__error ${classNames.error ?? ''}`}>{error}</p>
  {:else if helperText && !error}<p id={messageId} class={`bf-choice-group__help ${classNames.helper ?? ''}`}>{helperText}</p>{/if}
</fieldset>
