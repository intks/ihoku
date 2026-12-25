import type { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: 'ihoku',
  project: { link: 'https://github.com/intks/ihoku' },

  docsRepositoryBase: 'https://github.com/intks/ihoku/tree/main/apps/docs',
  head: (
    <>
      <link rel='icon' href='/favicon.ico' sizes='any' />
      <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
    </>
  ),
}

export default config
