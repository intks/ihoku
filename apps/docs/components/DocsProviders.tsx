import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import Router from 'next/router'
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

const restoreStuckScrollLock = () => {
  const openOverlay = document.querySelector('[aria-modal="true"], .MuiModal-root, .nextra-search dialog, [role="dialog"]')
  if (openOverlay) {
    return
  }

  if (document.body.style.overflow === 'hidden') {
    document.body.style.removeProperty('overflow')
  }

  if (document.documentElement.style.overflow === 'hidden') {
    document.documentElement.style.removeProperty('overflow')
  }

  if (document.body.style.paddingRight) {
    document.body.style.removeProperty('padding-right')
  }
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

  useEffect(() => {
    const handleRouteChange = () => {
      window.requestAnimationFrame(() => {
        restoreStuckScrollLock()
      })
    }

    Router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      Router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [])

  return (
    <CacheProvider value={emotionCache}>
      <WebUiProvider themeMode={themeMode} disableCssBaseline>
        {children}
      </WebUiProvider>
    </CacheProvider>
  )
}

export default DocsProviders
