import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import {
  Button,
  Dialog,
  PRIMARY,
  SECONDARY,
  Stack,
  TextField,
  WebUiProvider,
  customShadows,
  palette,
  pxToRem,
  remToPx,
  theme,
  useDialogContext,
  useToast,
} from '@intks/ihoku-components'
import type { ThemeMode } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

const DialogCount = () => {
  const { openedDialogCount, increaseDialogCount, decreaseDialogCount } = useDialogContext()

  return (
    <Stack direction='row' spacing={1} alignItems='center'>
      <Typography variant='body2'>Open dialogs: {openedDialogCount}</Typography>
      <Button size='small' variant='outlined' onClick={increaseDialogCount}>
        Increase
      </Button>
      <Button size='small' variant='outlined' onClick={decreaseDialogCount}>
        Decrease
      </Button>
    </Stack>
  )
}

const ToastButton = () => {
  const { addToast } = useToast()

  const handleClick = () => {
    addToast({ message: 'Saved from WebUiProvider', type: 'success' })
  }

  return (
    <Button variant='contained' onClick={handleClick}>
      Show toast
    </Button>
  )
}

export const WebUiProviderDemo = () => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light')
  const [open, setOpen] = useState(false)

  const handleToggleMode = () => {
    setThemeMode((current) => (current === 'light' ? 'dark' : 'light'))
  }

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <ComponentPreview title='Theme, dialog context, and toasts'>
      <WebUiProvider themeMode={themeMode} disableCssBaseline>
        <Stack spacing={2}>
          <Stack direction='row' spacing={1}>
            <Button variant='outlined' onClick={handleToggleMode}>
              Switch to {themeMode === 'light' ? 'dark' : 'light'}
            </Button>
            <Button variant='contained' onClick={handleOpen}>
              Open dialog
            </Button>
            <ToastButton />
          </Stack>
          <TextField label='Themed field' defaultValue='ihoku' />
          <DialogCount />
          <Dialog
            open={open}
            onClose={handleClose}
            title='Themed dialog'
            description='This dialog uses the ihoku theme provided by WebUiProvider.'
            actions={[{ label: 'Close', onClick: handleClose, variant: 'contained' }]}
          />
        </Stack>
      </WebUiProvider>
    </ComponentPreview>
  )
}

const TOKEN_SWATCHES = [
  { name: 'PRIMARY', token: PRIMARY },
  { name: 'SECONDARY', token: SECONDARY },
] as const

export const ThemeTokensDemo = () => {
  const lightTheme = theme('light')
  const lightPalette = palette('light')
  const shadows = customShadows('light')

  return (
    <ComponentPreview title='Theme tokens'>
      <Stack spacing={2}>
        <Typography variant='body2'>
          pxToRem(16) = {pxToRem(16)}; remToPx(&apos;1.5rem&apos;) = {remToPx('1.5rem')}
        </Typography>
        <Typography variant='body2'>
          Light primary: {lightPalette.primary.main}; border radius: {lightTheme.shape.borderRadius}
        </Typography>
        <Stack direction='row' spacing={1} flexWrap='wrap'>
          {TOKEN_SWATCHES.map(({ name, token }) => (
            <Box
              key={name}
              sx={{
                px: 1.5,
                py: 1,
                borderRadius: 1,
                bgcolor: token.main,
                color: token.contrastText,
                boxShadow: shadows.z4,
              }}
            >
              {name}
            </Box>
          ))}
        </Stack>
      </Stack>
    </ComponentPreview>
  )
}
