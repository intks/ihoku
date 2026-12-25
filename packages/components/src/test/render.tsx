import type { ReactElement, ReactNode } from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { ThemeProvider } from '@mui/material'

import WebUiProvider from '../WebUiProvider'
import { theme } from '../styles'

const ThemeWrapper = ({ children }: { children: ReactNode }) => (
  <ThemeProvider theme={theme()}>{children}</ThemeProvider>
)

export const renderWithTheme = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) =>
  render(ui, { wrapper: ThemeWrapper, ...options })

export const renderWithProvider = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) =>
  render(ui, { wrapper: WebUiProvider, ...options })
