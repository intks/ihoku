import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import type { Palette } from '@mui/material'
import { CssBaseline, ThemeProvider } from '@mui/material'

import ConfirmProvider from './ConfirmProvider'
import { ToastProvider } from './ToastProvider'
import { theme } from './styles'
import type { ThemeMode } from './styles'
import { acquireBodyScrollLock } from './utils/bodyScrollLock'

export type CustomPalette = Partial<Pick<Palette, 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success'>>

export interface WebUiProviderProps {
  children: ReactNode
  themeMode?: ThemeMode
  customPalette?: CustomPalette
  /**
   * Skip MUI CssBaseline so host apps (for example Nextra docs) can keep their own
   * global html/body styles.
   */
  disableCssBaseline?: boolean
}

export type { ThemeMode }

export interface DialogContextValue {
  openedDialogCount: number
  increaseDialogCount: () => void
  decreaseDialogCount: () => void
}

export const DialogContext = createContext<DialogContextValue | null>(null)

const WebUiProvider = ({
  children,
  themeMode = 'light',
  customPalette,
  disableCssBaseline = false,
}: WebUiProviderProps) => {
  const [openedDialogCount, setOpenedDialogCount] = useState(0)

  const increaseDialogCount = useCallback(() => setOpenedDialogCount((prev) => prev + 1), [])
  const decreaseDialogCount = useCallback(() => setOpenedDialogCount((prev) => Math.max(0, prev - 1)), [])

  const value = useMemo(
    () => ({ openedDialogCount, increaseDialogCount, decreaseDialogCount }),
    [decreaseDialogCount, increaseDialogCount, openedDialogCount]
  )

  const isScrollLocked = openedDialogCount > 0

  useEffect(() => {
    if (!isScrollLocked) {
      return
    }

    return acquireBodyScrollLock()
  }, [isScrollLocked])

  return (
    <DialogContext.Provider value={value}>
      <ThemeProvider theme={theme(themeMode, customPalette)}>
        {disableCssBaseline ? null : <CssBaseline />}
        <ToastProvider>
          <ConfirmProvider>{children}</ConfirmProvider>
        </ToastProvider>
      </ThemeProvider>
    </DialogContext.Provider>
  )
}

export const useDialogContext = () => {
  const context = useContext(DialogContext)
  if (!context) {
    throw new Error('useDialogContext must be used within a WebUiProvider')
  }
  return context
}

WebUiProvider.displayName = 'WebUiProvider'

export default WebUiProvider
