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

## Release Flow

1. Update the version in `packages/hooks/package.json` or `packages/components/package.json`
2. Build the package:
   - `yarn build:ihoku-hooks`
   - `yarn build:ihoku-components`
3. Publish from the package directory:
   - `cd packages/hooks && npm publish --access public`
   - `cd packages/components && npm publish --access public`

## License

MIT
