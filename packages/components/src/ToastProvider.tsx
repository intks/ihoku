import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import type { AlertProps } from '@mui/material'
import { Alert, Box, Grow, Snackbar, useTheme } from '@mui/material'
import { v4 as uuidv4 } from 'uuid'

export interface ToastMessage {
  key: string
  message: string | ReactNode
  type: AlertProps['severity']
  duration?: number
}

export interface AddToastProp {
  message: string | ReactNode
  type?: AlertProps['severity']
  key?: string
}

export interface ToastContextType {
  addToast: ({ message, type, key }: AddToastProp) => void
  toastState: ToastMessage[]
}

export interface ToastProviderProps {
  children: ReactNode
}

const AUTO_HIDE_DURATION = 5000
const MAX_TOASTS = 10

const ToastContext = createContext<ToastContextType | null>(null)

export const useToast = () => {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }

  return context
}

const Toast = ({ toast, onClose }: { toast: ToastMessage; onClose: () => void }) => {
  useEffect(() => {
    if (!toast.duration) {
      return
    }

    const timer = window.setTimeout(() => {
      onClose()
    }, toast.duration)

    return () => {
      window.clearTimeout(timer)
    }
  }, [onClose, toast.duration])

  return (
    <Grow in timeout={300}>
      <Alert
        severity={toast.type}
        role='status'
        sx={{
          overflowWrap: 'anywhere',
        }}
        onClose={onClose}
      >
        {toast.message}
      </Alert>
    </Grow>
  )
}

const ToastProvider = ({ children }: ToastProviderProps) => {
  const theme = useTheme()
  const [toastState, setToastState] = useState<ToastMessage[]>([])

  const addToast = useCallback(({ message, type = 'success', key }: AddToastProp) => {
    const toastKey = key ? `${uuidv4()}-${key}` : uuidv4()

    setToastState((prev) => {
      if (prev.some((toast) => toast.key === toastKey)) {
        return prev
      }

      const rest = prev.length < MAX_TOASTS ? prev : prev.slice(0, -1)

      return [{ message, type, duration: AUTO_HIDE_DURATION, key: toastKey }, ...rest]
    })
  }, [])

  const handleClose = useCallback((key: string) => {
    setToastState((prevState) => prevState.filter((toast) => toast.key !== key))
  }, [])

  const value = useMemo(() => ({ addToast, toastState }), [addToast, toastState])

  return (
    <>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open
        autoHideDuration={null}
        transitionDuration={0}
        sx={{
          top: 64,
          minWidth: 240,
          maxWidth: 'calc(100% - 480px)',
          [theme.breakpoints.down('sm')]: {
            maxWidth: 320,
            right: 0,
            left: 0,
            marginLeft: 'auto',
            marginRight: 'auto',
          },
        }}
      >
        <Box display='flex' flexDirection='column' gap={1} aria-live='polite' aria-relevant='additions'>
          {toastState.map((toast) => (
            <Toast key={toast.key} toast={toast} onClose={() => handleClose(toast.key)} />
          ))}
        </Box>
      </Snackbar>

      <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
    </>
  )
}

ToastProvider.displayName = 'ToastProvider'

export { ToastProvider }
