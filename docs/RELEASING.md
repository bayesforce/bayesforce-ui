# Releasing Bayesforce UI

The package is published to GitHub Packages by `.github/workflows/publish.yml` when a GitHub release is published. The release tag must match `package.json` with a `v` prefix and point to the current `main` commit.

## Publish 1.0.0

1. Merge the Storybook component work and the v1 readiness work into `dev` through pull requests. Promote `dev` to `main` through a pull request. Confirm that `main` contains version `1.0.0`, the publish workflow, and the completed changelog.
2. In the `bayesforce-ui` repository, open **Releases → Draft a new release**. Create tag `v1.0.0` from `main`. Use **Bayesforce UI 1.0.0** as the title and the `1.0.0` changelog entry as the notes. Publish it as the latest release, without a pre-release label.
3. In **Actions**, verify that **Publish UI package** completes. The job validates the package, builds Storybook, runs browser tests, and publishes to GitHub Packages.
4. Verify the registry version with `npm view @bayesforce/ui version --registry=https://npm.pkg.github.com`. Confirm that the package page lists `1.0.0` and that consuming repositories have **Read** access under **Package settings → Manage Actions access**.
5. Update each consuming repository to `@bayesforce/ui@^1.0.0`, commit its lockfile, and verify its build through the normal pull request flow.

## Retire 0.1.0

After consumers have moved to version 1, remove the old package version from the **Bayesforce organization → Packages → ui → View and manage all versions** page. Select version `0.1.0` and choose **Delete**. Keep the `ui` package itself; version `1.0.0` must remain available. See [GitHub's package version instructions](https://docs.github.com/en/packages/learn-github-packages/deleting-and-restoring-a-package).

The old repository release is separate from the npm package version. Remove the `v0.1.0` entry under **Releases** if it should no longer appear as a downloadable release. If the old tag should also be removed, delete it after deleting the release with `git push origin --delete v0.1.0`. Deleting the release or tag alone does not remove package version `0.1.0` from GitHub Packages. See [GitHub's release instructions](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository).

Confirm retirement with `npm view @bayesforce/ui versions --json --registry=https://npm.pkg.github.com` and check that product lockfiles no longer resolve `0.1.0`.
