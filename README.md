# Bayesforce UI

`@bayesforce/ui` is the shared Svelte component and design token package for Bayesforce projects. The first release contains a Button component, color tokens, and Manrope typography. Its source repository may be public while the GitHub Package stays private.

## Local package check

Use Node.js 24.16.0 and pnpm 11.23.0.

```sh
pnpm install --frozen-lockfile
pnpm validate
pnpm pack
```

`pnpm validate` checks Svelte types, builds `dist/`, and checks the npm package exports. The package includes only `dist/` plus npm's standard metadata files.

## First publication runbook

1. Commit these files and push them to the `bayesforce-ui` repository's `main` branch. The repository is currently empty, so this creates its initial commit.
2. In GitHub, open **Releases → Draft a new release**. Create tag `v0.1.0` from `main`, then publish the release. The [publish workflow](.github/workflows/publish.yml) checks that the tag matches `package.json`, validates the package, and publishes it using the repository's `GITHUB_TOKEN`.
3. In the workflow run under **Actions**, confirm that **Publish UI package** succeeds. Open the `@bayesforce/ui` package under the Bayesforce organization's packages and confirm its visibility is **Private**. New GitHub npm packages default to private, but verify this setting after the first publication.
4. In the package's **Package settings → Manage Actions access**, grant each consuming repository **Read** access. Start with the `bayesforce` repository when its frontend adopts the package. Grant access to other product repositories as they need it. The source repository's visibility does not grant those workflows package access automatically.
5. Give developers who install the package locally a GitHub personal access token (classic) with `read:packages` and access to this package. Keep the token in the developer's user-level npm configuration or environment, never in this repository.

For a later release, update `package.json` to a new version, merge the change into `main`, and publish a GitHub release with the matching `v` tag. npm package versions are immutable.

## Use in a Svelte project

Add this line to the consuming project's committed `.npmrc`:

```ini
@bayesforce:registry=https://npm.pkg.github.com
```

Authenticate locally using `npm login --scope=@bayesforce --auth-type=legacy --registry=https://npm.pkg.github.com`, entering the GitHub username and a token with `read:packages`. Then install and import the package:

```sh
pnpm add @bayesforce/ui
```

```svelte
<script lang="ts">
  import '@bayesforce/ui/styles.css';
  import { Button } from '@bayesforce/ui';
</script>

<Button onclick={() => alert('Ready')}>Continue</Button>
```

For GitHub Actions in a consuming repository, grant that repository package read access, configure `actions/setup-node` with `registry-url: https://npm.pkg.github.com` and `scope: '@bayesforce'`, and set `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` on its install step. Docker builds that install the private package also need registry credentials passed as a build secret.

GitHub documentation covers [npm registry authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry) and [package access for workflows](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility).
