import type { AppProps } from 'next/app'
import type { EmotionCache } from '@emotion/cache'

import DocsProviders from '../components/DocsProviders'

interface DocsAppProps extends AppProps {
  emotionCache?: EmotionCache
}

const App = ({ Component, pageProps, emotionCache }: DocsAppProps) => {
  return (
    <DocsProviders emotionCache={emotionCache}>
      <Component {...pageProps} />
    </DocsProviders>
  )
}

export default App
