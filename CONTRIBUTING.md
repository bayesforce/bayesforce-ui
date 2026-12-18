# Contributing

Create a feature branch from the latest `dev`, then open a pull request to `dev`. Changes reach `main` through a `dev` → `main` pull request.

## Local checks

Use the Node.js and pnpm versions in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm validate
pnpm exec playwright install chromium
pnpm test
```

## Components

- Keep reusable components in `src/lib/atoms`, `src/lib/molecules`, or `src/lib/organisms`; export public components and types from `src/lib/index.ts`.
- Use typed props and stable value types. For editable state, support Svelte binding and a clearly named change callback. Keep example content in stories rather than component defaults.
- Accept `class` for local styling. Use the shared tokens and `Icon` component for visual consistency.
- Give interactive controls accessible names, keyboard behavior, and visible focus states.
- Add a Storybook example for each public component and a browser test for behavior that a static story cannot verify. Update the changelog when a change affects consumers.

See the [component API guide](docs/API.md) for the current conventions.
