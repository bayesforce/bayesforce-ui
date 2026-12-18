# Component API

Bayesforce UI is a Svelte 5 library. Import components and types from `@bayesforce/ui`, and import `@bayesforce/ui/styles.css` once in the application. Storybook shows the available variants and interactions for every component.

## State and callbacks

Use Svelte's `bind:` syntax for state that the component can change. Components that accept `value` expose `onValueChange` when a callback is more convenient. The callback receives the same type as `value` and runs for user changes. Boolean controls use `checked` and `onCheckedChange`; components with several state fields name their callbacks after the field, such as `onPageChange` and `onLanguageChange`.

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

The input and selection components keep their value types stable: text and code use `string`, numeric scores use `number`, toggles use `boolean`, multiple selections use arrays, and structured editors use their exported data types. For example, `ScoreInput` binds a numeric score; its optional `onChange` also reports the selected grade metadata. `JSONEditor` binds `JsonValue`. `Slider` uses the exported `SliderValue` type for a single value or a range.

Most composite components take data rather than embedded demonstration content. Pass typed arrays such as `options`, `items`, `columns`, or `steps`; use their exported item types when constructing data. Provide snippets where the component offers them for custom content. Storybook examples demonstrate these patterns.

## Accessibility

Provide a visible `label` where a control supports it. For icon-only actions, use the documented accessible name prop or native `aria-label`. Dialogs and drawers need a meaningful title. The library handles focus, keyboard interaction, and state attributes inside interactive components; consumers should still provide meaningful content, image alternatives, and contrast for custom colors.

## Styling and extension

The stylesheet defines `--bf-*` design tokens. Components accept `class` for local styling; several compound components also expose `classNames` for their internal regions. Use these hooks and CSS variables before targeting internal markup. Native input attributes are forwarded by the primitive input components, so standard attributes such as `name`, `required`, and `autocomplete` work as expected.

## Release checks

`pnpm validate` type-checks and packages the public exports. `pnpm test` builds Storybook and runs browser behavior and accessibility tests across every component story. Both checks run on pull requests and before package publication.
