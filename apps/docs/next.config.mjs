import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config',
})

const repo = 'ihoku'
const isDev = process.env.NODE_ENV !== 'production'
const isCI = process.env.CI === 'true' || process.env.NEXT_PUBLIC_IS_CI === 'true'

const isProd = !isDev
const isDeploy = isProd && isCI

const buildConfig = {
  output: isProd ? 'export' : undefined,
  basePath: isDeploy ? `/${repo}` : undefined,
  assetPrefix: isDeploy ? `/${repo}/` : undefined,
}

export default withNextra({
  reactStrictMode: true,
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['@intks/ihoku-components', '@intks/ihoku-hooks'],
  compiler: {
    emotion: true,
  },
  // Next 15's built-in lint uses ESLint 9 option names; this repo lints with ESLint 8 via `yarn lint`.
  eslint: {
    ignoreDuringBuilds: true,
  },

  ...buildConfig,
})
