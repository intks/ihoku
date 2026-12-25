import type { AppProps } from 'next/app'
import type { EmotionCache } from '@emotion/cache'

import DocsProviders from '../components/DocsProviders'
import { inter, jetbrainsMono } from '../fonts'
import '../styles/globals.css'

interface DocsAppProps extends AppProps {
  emotionCache?: EmotionCache
}

const App = ({ Component, pageProps, emotionCache }: DocsAppProps) => {
  return (
    <DocsProviders emotionCache={emotionCache}>
      <style
        dangerouslySetInnerHTML={{
          __html: `:root{--font-inter:${inter.style.fontFamily};--font-jetbrains-mono:${jetbrainsMono.style.fontFamily};}`,
        }}
      />
      <Component {...pageProps} />
    </DocsProviders>
  )
}

export default App
