# Bayesforce UI

Shared Svelte components and design tokens for Bayesforce products.

## Install

Configure the Bayesforce scope in the consuming project's `.npmrc`:

```ini
@bayesforce:registry=https://npm.pkg.github.com
```

Authenticate to GitHub Packages with a token that has `read:packages`, then install:

```sh
npm login --scope=@bayesforce --auth-type=legacy --registry=https://npm.pkg.github.com
pnpm add @bayesforce/ui
```

## Use

```svelte
<script lang="ts">
  import '@bayesforce/ui/styles.css';
  import { Button } from '@bayesforce/ui';
</script>

<Button type="submit">Continue</Button>
```

The stylesheet provides Bayesforce color and typography tokens and loads DM Sans. Components include buttons, icons, avatars, badges, chat messages, code display, file items, and form inputs. See Storybook for the complete component catalogue and interactive examples.

## Develop

Use Node.js 24.16.0 and pnpm 11.23.0.

```sh
pnpm install --frozen-lockfile
pnpm validate
pnpm storybook
```

Components are organized as atoms, molecules, and organisms in `src/lib`. Stories live in `stories` and can be built with `pnpm storybook:build`.
