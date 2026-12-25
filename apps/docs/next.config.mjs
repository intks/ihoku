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
  // Linting is handled by oxlint via `yarn lint`; skip Next.js's built-in ESLint during builds.
  eslint: {
    ignoreDuringBuilds: true,
  },

  ...buildConfig,
})
