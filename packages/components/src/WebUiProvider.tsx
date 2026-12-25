import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import type { Palette } from '@mui/material'
import { CssBaseline, ThemeProvider } from '@mui/material'

import { ToastProvider } from './ToastProvider'
import { theme } from './styles'
import type { ThemeMode } from './styles'

export type CustomPalette = Partial<Pick<Palette, 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success'>>

export interface WebUiProviderProps {
  children: ReactNode
  themeMode?: ThemeMode
  customPalette?: CustomPalette
}

export type { ThemeMode }

export interface DialogContextValue {
  openedDialogCount: number
  increaseDialogCount: () => void
  decreaseDialogCount: () => void
}

const DialogContext = createContext<DialogContextValue | null>(null)

const WebUiProvider = ({ children, themeMode = 'light', customPalette }: WebUiProviderProps) => {
  const [openedDialogCount, setOpenedDialogCount] = useState(0)

  const increaseDialogCount = useCallback(() => setOpenedDialogCount((prev) => prev + 1), [])
  const decreaseDialogCount = useCallback(() => setOpenedDialogCount((prev) => Math.max(0, prev - 1)), [])

  const value = useMemo(
    () => ({ openedDialogCount, increaseDialogCount, decreaseDialogCount }),
    [decreaseDialogCount, increaseDialogCount, openedDialogCount]
  )

  useEffect(() => {
    document.body.style.overflow = openedDialogCount > 0 ? 'hidden' : 'initial'
  }, [openedDialogCount])

  return (
    <DialogContext.Provider value={value}>
      <ThemeProvider theme={theme(themeMode, customPalette)}>
        <CssBaseline />
        <ToastProvider>{children}</ToastProvider>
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
