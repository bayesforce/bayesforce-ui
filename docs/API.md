# Component API

Bayesforce UI is a Svelte 5 library. Import components and types from `@bayesforce/ui`, and import `@bayesforce/ui/styles.css` once in the application. Storybook shows the available variants and interactions for every component.

## State and callbacks

Use Svelte's `bind:` syntax for state that the component can change. Value controls also expose `onValueChange` for user changes. The callback receives the same type as the bound value. `Checkbox`, `Radio`, and `Switch` use `checked` and `onCheckedChange`. Components with several state fields name callbacks after the field, such as `onPageChange` and `onLanguageChange`.

```svelte
<script lang="ts">
  import { InputLabel, TextInput, Checkbox, Select, type SelectOption } from '@bayesforce/ui';

  let name = $state('');
  let accepted = $state(false);
  let role = $state('');
  const roles: SelectOption[] = [
    { value: 'designer', label: 'Designer' },
    { value: 'engineer', label: 'Engineer' }
  ];
</script>

<InputLabel htmlFor="name">Name</InputLabel>
<TextInput id="name" bind:value={name} />
<Checkbox label="I agree" bind:checked={accepted} />
<Select label="Role" options={roles} bind:value={role} />
```

Common state shapes are consistent across the library:

| State | Components | Type |
| --- | --- | --- |
| Text or code | `TextInput`, `Textarea`, `CodeEditor` | `string` |
| Checked state | `Checkbox`, `Radio`, `Switch` | `boolean` |
| Score | `ScoreInput` | `number` |
| Multiple selection | `MultiSelect`, `TagsInput`, `Transfer` | `string[]` |
| Slider | `Slider` | `SliderValue` (`number` or a two-number range) |
| JSON data | `JSONEditor` | `JsonValue` |

`ScoreInput` also provides grade metadata through `onChange`. `BooleanInput` uses `value` because its options can represent booleans, strings, or numbers. Use the exported types for structured component data and callbacks.

Composite components take data rather than embedded demonstration content. Pass typed arrays such as `options`, `items`, `columns`, or `steps`; use their exported item types when constructing data. Provide Svelte snippets where the component offers them for custom content. Storybook examples demonstrate these patterns.

## Accessibility

Provide a visible `label` where a control supports it. Pair primitive inputs with `InputLabel` and matching IDs. Give icon-only actions an accessible name. Dialogs and drawers need a meaningful title. Provide image alternatives and sufficient contrast when passing custom content or colors.

## Styling and extension

The stylesheet defines `--bf-*` design tokens. Components accept `class` for local styling; several compound components also expose `classNames` for their internal regions. Use these hooks and CSS variables before targeting internal markup. Native input attributes are forwarded by the primitive input components, so standard attributes such as `name`, `required`, and `autocomplete` work as expected.

## Release checks

`pnpm validate` type-checks and packages the public exports. `pnpm test` builds Storybook and runs browser behavior and accessibility tests across every component story. Both checks run on pull requests and before package publication.
