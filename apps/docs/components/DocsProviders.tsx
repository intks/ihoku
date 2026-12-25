import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import { CacheProvider } from '@emotion/react'
import type { EmotionCache } from '@emotion/cache'
import { WebUiProvider } from '@intks/ihoku-components'
import type { ThemeMode } from '@intks/ihoku-components'

import createEmotionCache from '../createEmotionCache'

const clientSideEmotionCache = createEmotionCache()

interface DocsProvidersProps {
  children: ReactNode
  emotionCache?: EmotionCache
}

const getDocumentThemeMode = (): ThemeMode => {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

const DocsProviders = ({ children, emotionCache = clientSideEmotionCache }: DocsProvidersProps) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light')

  useEffect(() => {
    const syncThemeMode = () => {
      setThemeMode(getDocumentThemeMode())
    }

    syncThemeMode()

    const observer = new MutationObserver(syncThemeMode)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => observer.disconnect()
  }, [])

  return (
    <CacheProvider value={emotionCache}>
      <WebUiProvider themeMode={themeMode}>{children}</WebUiProvider>
    </CacheProvider>
  )
}

export default DocsProviders
