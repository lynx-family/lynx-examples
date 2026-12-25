# Contributing to Lynx Examples

Thank you for your interest in contributing to Lynx Examples! Contributions are always welcome, no matter how large or small.

## Table of Contents

- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Setup](#setup)
- [Development Workflow](#development-workflow)
  - [Building Projects](#building-projects)
  - [Running Examples](#running-examples)
  - [Creating a New Example](#creating-a-new-example)
- [Contribution Guidelines](#contribution-guidelines)
  - [Pull Requests](#pull-requests)
  - [Merge Requirements](#merge-requirements)
  - [Commits](#commits)
  - [Code Style](#code-style)
  - [Media Assets](#media-assets)
- [Project Structure](#project-structure)
- [Publishing a New Package](#publishing-a-new-package)
- [Need Help?](#need-help)

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Use the version pinned in [`.nvmrc`](./.nvmrc), which Renovate,
  CI, and release workflows also use. With nvm, run `nvm install` from the
  repository root to install and select that version.
- **pnpm**: We use pnpm as our package manager. Enable it with `corepack enable`

### Setup

Clone the repository with SSH (recommended after [connecting to GitHub with
SSH]):

```sh
git clone git@github.com:lynx-family/lynx-examples.git
```

Alternatively, clone with HTTPS:

```sh
git clone https://github.com/lynx-family/lynx-examples.git
```

Then enter the repository root and install dependencies:

```sh
cd lynx-examples
pnpm install
```

## Development Workflow

### Building Projects

To build all projects in the workspace:

```sh
pnpm build
```

To build a specific example:

```sh
pnpm --filter <example-name> build
```

Dependencies listed in the default `catalog` in `pnpm-workspace.yaml` use
`"catalog:"` in workspace package manifests. Update shared versions in that
catalog instead of pinning a version in an individual example. Downstream
package replacement relies on these references to synchronize dependencies.
Local `"workspace:*"` links are also supported. Unrestricted `"*"`
declarations are only supported in `peerDependencies`.

CI checks all workspace packages, including private and nested packages, with:

```sh
node .github/scripts/check-catalog-dependencies.mjs
```

### Running Examples

To run a specific example in development mode:

```sh
pnpm --filter <example-name> run dev
```

For instance, to run the CSS example:

```sh
pnpm --filter css run dev
```

> [!NOTE]
> You need [Lynx Explorer](https://lynxjs.org/guide/start/quick-start.html#installation) to develop with these examples. Make sure it's installed before running the examples.

### Creating a New Example

1. Create a new directory in the `examples` folder
2. Copy the structure from an existing example as a starting point
3. Update the `package.json` with appropriate name and dependencies
4. Add your example code
5. Update the README.md to include your new example

## Contribution Guidelines

### Pull Requests

1. Fork the repository and create a new branch for your feature or bugfix
2. Make your changes, following our code style guidelines
3. Add or update tests if necessary
4. Ensure your code passes all tests and builds successfully
5. Open a draft pull request by default with a clear description of the changes

PR courtesy: leave readiness, review conversation resolution, and merging to
human maintainers. All pull requests require human review and manual merging.
AI coding agents and automated reviewers must follow the policy in the
[pull request template](.github/pull_request_template.md).

### Merge Requirements

> **Important**
>
> This repository has enabled GitHub's **Require branches to be up to date
> before merging** setting. Do not merge an out-of-date branch. Update it with
> the latest `main` and wait for all required checks to pass again. This
> repository builds the entire workspace together, so shared dependencies and
> build configuration can affect packages outside the files changed by a pull
> request.

### Commits

- Follow [Conventional Commits] for commit subjects
- Keep the subject focused, and limit every commit message line to 72
  characters
- Use concise, direct English
- Use the body to explain what changed, why it was needed, and how it was
  verified or affects users. Use clear paragraphs or bullets; fixed subsection
  headings are not required
- Use optional footers in the following form:

```text
issue: #12345
doc: https://example.com
TEST: Relevant test cases
```

All three footers are optional. Footer names are case-sensitive: use lowercase
`issue` and `doc`, and uppercase `TEST`.

When including `TEST`, use exactly one `TEST` footer. Combine multiple checks
on that line with semicolons, and keep the line within the 72-character limit.
Summarize the checks if listing every command would exceed the limit. Do not
add one `TEST` footer per command.

Correct:

```text
TEST: pnpm test; pnpm dprint check; pnpm meta-updater --test
```

Incorrect:

```text
TEST: pnpm test
TEST: pnpm dprint check
TEST: pnpm meta-updater --test
```

### Code Style

- We use [dprint](https://dprint.dev/) for code formatting
- Our formatting is automatically applied using git hooks when you commit

### Media Assets

**Use CDN URLs by default** for images, audio, video, fonts, PDFs, and 3D assets.
Examples feed into downstream `lynx-family/lynx-website` builds, so committed
media increases both package size and website build size. Use stable, immutable
CDN URLs and optimize media before uploading. Local media should be limited to
small icons or fixtures needed to demonstrate the API. Host decorative photos
and preview screenshots on the CDN; `preview-image.*` files have no automatic
exemption. Larger fixtures for media APIs require a reviewed exception.

Use publicly accessible asset URLs, such as those on `lf-lynx.tiktok-cdns.com`.
The Asset URL Check rejects domains in the
[block list](.github/scripts/blocked-domains.txt) and their subdomains. It
scans tracked source, documentation, and configuration files, including bare
domain names and URLs in launch or redirect parameters. To run the check locally:

```sh
node .github/scripts/check-asset-urls.mjs
```

Media Budget CI uses stricter limits than the website repository so examples
stay focused on code:

| Budget                         | Limit  | Result when exceeded |
| ------------------------------ | ------ | -------------------- |
| Individual new media blob      | 10 KiB | Warning              |
| Individual new media blob      | 32 KiB | Failure              |
| Total unique new media in a PR | 64 KiB | Failure              |

Limits use binary units (1 KiB = 1024 bytes); exactly the limit passes.
The checker covers media extensions case-insensitively across the repository,
including 3D textures and authoring/source assets. See
[the checker](.github/scripts/check-media-budget.mjs) for the extension list.

CI compares the committed PR merge tree with its first parent, the current
target branch. Unchanged regular media files are exempt, including
permission-only changes. New paths that rename or copy regular-file blobs
already in the target tree are also exempt. Replacements at existing paths
count their full final size, even if that content exists elsewhere in the
target tree. Symlink-to-regular replacements count as media payloads.
Identical budgeted blobs count once, and deletions do not offset new media.
Intermediate commits and uncommitted files do not affect the result.

After committing your changes, run the same check locally from the repository
root with a fetched target branch:

```sh
node .github/scripts/check-media-budget.mjs origin/main HEAD
```

If local media above the budget is necessary, request maintainer review and add
an exception to
[media-budget-allowlist.json](.github/scripts/media-budget-allowlist.json).
Each entry must contain exactly `path` (repository-relative), `blobOid` (the
exact Git blob ID), `reason` (why CDN hosting is unsuitable), and `issue` (an
HTTPS issue or decision URL recording the review). Obtain the committed blob
ID with `git rev-parse HEAD:path/to/asset.png`. Exceptions apply only to that
exact path and content, remain visible in CI, and require a new review when
content changes. Remove exceptions when their files are deleted.

For local media, also decide explicitly whether it should be inlined. Use
`?inline` for small assets that must stay self-contained when bundles are
relocated; otherwise verify that emitted assets are packaged and reachable
from the final `output.assetPrefix`.

## Project Structure

The repository is organized as follows:

- `examples/`: Contains all the example projects
- `api/`: API-related code and examples
- `tools/`: Repository maintenance scripts and their tests
- `.changeset/`: Used for managing versioning of packages
- `.github/`: GitHub specific files (workflows, templates, etc.)

## Publishing a New Package

New non-private workspace packages must exist on npm before they are merged.
This allows npm Trusted Publishing to be configured before the release workflow
attempts its first OIDC publish.

Bootstrap publishing is a maintainer-only operation. It requires an npm account
with permission to create and publish packages under the `@lynx-example` scope.
When CI reports a new unpublished package, a maintainer should check out the
pull request and verify that the reviewed generator and copied license are
identical to the latest `main` versions before running it:

```sh
PR_NUMBER=123
PACKAGE_DIR=examples/example-name

gh pr checkout "$PR_NUMBER"
git fetch origin
git diff --exit-code origin/main -- \
  LICENSE tools/bootstrap-package/index.mjs
node tools/bootstrap-package/index.mjs "$PACKAGE_DIR"
```

The generator uses only Node.js built-ins, so no dependency installation is
required. The diff command must succeed; if it reports changes, stop and land
the tooling changes separately before continuing. Do not run package manager
commands or scripts from the contributor-controlled checkout.

The bootstrap command generates a minimal placeholder instead of publishing
directly from the workspace, where dependencies may use pnpm catalog
references. Review the generated package, then follow the printed commands to
log in to the public npm registry and publish it under the `oidc-bootstrap`
tag. The placeholder version is `0.0.0-oidc-bootstrap.0` and contains no
functional source or dependencies. If the package already exists on the public
registry, the command highlights that status and warns the maintainer not to
publish the generated placeholder.

The maintainer must then configure the package's [npm Trusted Publisher] with:

- Repository: `lynx-family/lynx-examples`
- Workflow filename: `release.yml`
- Environment: `npm`
- Allowed action: `npm publish`

From an authenticated maintainer shell using npm `>=11.15.0`, verify the
current configuration:

```sh
npm trust list @lynx-example/<package-name> --json --registry=https://registry.npmjs.org/
```

Confirm that the output has `type: "github"`, repository
`lynx-family/lynx-examples`, file `release.yml`, environment `npm`, and that
the `permissions` array contains `createPackage`. The current release workflow
publishes directly through Changesets, so `createPackage` is required;
`createStagedPackage` alone is insufficient. A future migration to npm staged
publishing must update the release workflow to use `npm stage publish` and
change this verification requirement to `createStagedPackage` in the same
change. Empty output means that no Trusted Publisher is configured.

Pull request CI rejects newly publishable packages that have no versions on the
public npm registry. Rerun the failed CI job after the bootstrap publish and
Trusted Publisher setup are complete.

## Need Help?

- Visit [Lynx's documentation](https://lynxjs.org/) for more information
- Join our community channels for support
- Open an issue if you encounter any problems

Thank you for contributing to Lynx Examples!

[Conventional Commits]: https://www.conventionalcommits.org/
[connecting to GitHub with SSH]: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
[npm Trusted Publisher]: https://docs.npmjs.com/trusted-publishers
