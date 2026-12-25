# ihoku-monorepo

Monorepo for the ihoku React hooks and components libraries, plus the documentation site.

- `packages/hooks` – publishable package `@intks/ihoku-hooks`
- `packages/components` – publishable package `@intks/ihoku-components`
- `packages/eslint-config` – shared ESLint config `@intks/ihoku-eslint-config`
- `apps/docs` – docs site (`@intks/ihoku-doc`, Next.js + Nextra)

## Quick Start

```bash
# install dependencies for all workspaces
yarn install

# run docs locally
yarn dev:docs

# build all workspaces
yarn build
```

## Package: @intks/ihoku-hooks

Install:

```bash
npm install @intks/ihoku-hooks
# or
yarn add @intks/ihoku-hooks
# or
pnpm add @intks/ihoku-hooks
```

Usage:

```ts
import { useDisclosure } from '@intks/ihoku-hooks'
```

Peer dependencies:

- react >= 18
- react-dom >= 18

## Package: @intks/ihoku-components

Install:

```bash
npm install @intks/ihoku-components
# or
yarn add @intks/ihoku-components
# or
pnpm add @intks/ihoku-components
```

Usage:

```ts
import { Button, WebUiProvider } from '@intks/ihoku-components'
```

Peer dependencies:

- react >= 18
- react-dom >= 18
- @mui/material ^7
- @emotion/react ^11
- @emotion/styled ^11
- react-hook-form ^7 (optional, required for RHF components)

## Docs App

- Located at `apps/docs`
- Built with Next.js + Nextra

Run locally:

```bash
yarn dev:docs
```

## Scripts (root)

- `yarn build` – build hooks, components, and docs
- `yarn build:ihoku-hooks` – build `@intks/ihoku-hooks`
- `yarn build:ihoku-components` – build `@intks/ihoku-components`
- `yarn build:docs` – build docs site
- `yarn dev:docs` – start docs site
- `yarn lint` – run ESLint
- `yarn typecheck` – run TypeScript checks for all workspaces
- `yarn test` – run unit tests for hooks and components
- `yarn changeset` – add a changeset for `@intks/ihoku-hooks` and/or `@intks/ihoku-components`
- `yarn version-packages` – apply changesets, bump versions, and write changelogs
- `yarn release` – build the publishable packages and run `changeset publish`

## Release Flow

Releases are managed with [Changesets](https://github.com/changesets/changesets). Only `@intks/ihoku-hooks` and `@intks/ihoku-components` are published. `@intks/ihoku-doc` and `@intks/ihoku-eslint-config` stay private and are ignored.

1. After changing a publishable package, run `yarn changeset` and commit the generated markdown file under `.changeset/`.
2. Open a pull request as usual. When it lands on `main`, the Release workflow opens or updates a **Version Packages** pull request. That PR runs `yarn version-packages`, bumps versions, writes `CHANGELOG.md`, and consumes the pending changesets.
3. Merge the Version Packages PR. The Release workflow then builds both packages and publishes them to npm.

### GitHub secret for npm

Publishing needs a repository secret named `NPM_TOKEN`:

1. Create an npm access token that can publish `@intks/ihoku-hooks` and `@intks/ihoku-components`. Use a token that does not require 2FA on publish.
2. In GitHub, open **Settings → Secrets and variables → Actions** and add `NPM_TOKEN`.
3. Also enable **Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests**, so the Version Packages PR can be opened automatically.

Until `NPM_TOKEN` is set, the Release workflow still creates or updates the Version Packages PR and skips npm publish. After the secret is added, merging that PR publishes the new versions.

You can also start the Release workflow manually from the Actions tab (`workflow_dispatch`).

## License

MIT
