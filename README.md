# Bayesforce UI

A Svelte 5 component library for Bayesforce products. It provides shared design tokens and reusable atoms, molecules, and organisms, from form controls to complete interface patterns.

## Install

Add the GitHub Packages registry to your project's `.npmrc`:

```ini
@bayesforce:registry=https://npm.pkg.github.com
```

Authenticate with GitHub Packages using a token with `read:packages`, then install the package:

```sh
npm login --scope=@bayesforce --auth-type=legacy --registry=https://npm.pkg.github.com
pnpm add @bayesforce/ui@^1.0.0
```

## Use

Import the shared stylesheet once in your application. It provides DM Sans, color tokens, and component styles.

```svelte
<script lang="ts">
  import '@bayesforce/ui/styles.css';
  import { Button, InputLabel, TextInput } from '@bayesforce/ui';

  let name = $state('');
</script>

<InputLabel htmlFor="name">Name</InputLabel>
<TextInput id="name" bind:value={name} />
<Button disabled={!name.trim()} onclick={() => console.log(name)}>Continue</Button>
```

The components use typed props, Svelte bindings, and callbacks for user changes. See the [component API guide](docs/API.md) for conventions and examples. Run Storybook to explore variants, controls, and interaction states.

## Develop

Use Node.js 24.16.0 and pnpm 11.23.0.

```sh
pnpm install --frozen-lockfile
pnpm storybook
```

`pnpm validate` checks types and package exports. Install Chromium once with `pnpm exec playwright install chromium`, then run `pnpm test` to build Storybook and check component behavior and accessibility. Python 3 serves the built Storybook during browser tests.

See [Contributing](CONTRIBUTING.md), the [changelog](CHANGELOG.md), and the [release guide](docs/RELEASING.md).
