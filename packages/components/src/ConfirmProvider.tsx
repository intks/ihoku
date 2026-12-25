import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import ConfirmDialog from './ConfirmDialog'
import type { ConfirmDialogProps } from './ConfirmDialog'

export type ConfirmOptions = Omit<ConfirmDialogProps, 'open' | 'onConfirm' | 'onCancel' | 'loading'> & {
  /**
   * Optional async work to run after the user confirms. The dialog stays open until it settles.
   */
  onConfirm?: () => void | Promise<void>
}

export type ConfirmFn = (options?: ConfirmOptions) => Promise<boolean>

export interface ConfirmProviderProps {
  children: ReactNode
}

interface ConfirmRequest {
  options: ConfirmOptions
  resolve: (value: boolean) => void
}

const ConfirmContext = createContext<ConfirmFn | null>(null)

export const useConfirm = () => {
  const confirm = useContext(ConfirmContext)

  if (!confirm) {
    throw new Error('useConfirm must be used within a ConfirmProvider or WebUiProvider')
  }

  return confirm
}

const ConfirmProvider = ({ children }: ConfirmProviderProps) => {
  const [queue, setQueue] = useState<ConfirmRequest[]>([])
  const [loading, setLoading] = useState(false)
  const queueRef = useRef(queue)
  const lastOptionsRef = useRef<ConfirmOptions>({})
  const current = queue[0]

  queueRef.current = queue

  if (current) {
    lastOptionsRef.current = current.options
  }

  const confirm = useCallback<ConfirmFn>((options = {}) => {
    return new Promise<boolean>((resolve) => {
      setQueue((previous) => [...previous, { options, resolve }])
    })
  }, [])

  const settleCurrent = useCallback((value: boolean) => {
    const active = queueRef.current[0]
    active?.resolve(value)
    setQueue((previous) => previous.slice(1))
    setLoading(false)
  }, [])

  const handleCancel = useCallback(() => {
    if (loading) {
      return
    }

    settleCurrent(false)
  }, [loading, settleCurrent])

  const handleConfirm = useCallback(async () => {
    if (!current || loading) {
      return
    }

    setLoading(true)

    try {
      await current.options.onConfirm?.()
      settleCurrent(true)
    } catch {
      setLoading(false)
    }
  }, [current, loading, settleCurrent])

  useEffect(() => {
    return () => {
      queueRef.current.forEach((request) => {
        request.resolve(false)
      })
    }
  }, [])

  const value = useMemo(() => confirm, [confirm])
  const dialogOptions = current?.options ?? lastOptionsRef.current

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmDialog
        open={Boolean(current)}
        title={dialogOptions?.title}
        description={dialogOptions?.description}
        confirmText={dialogOptions?.confirmText}
        cancelText={dialogOptions?.cancelText}
        confirmColor={dialogOptions?.confirmColor}
        severity={dialogOptions?.severity}
        width={dialogOptions?.width}
        sx={dialogOptions?.sx}
        fullScreen={dialogOptions?.fullScreen}
        maxWidth={dialogOptions?.maxWidth}
        enabledBackdropClick={dialogOptions?.enabledBackdropClick}
        loading={loading}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      >
        {dialogOptions?.children}
      </ConfirmDialog>
    </ConfirmContext.Provider>
  )
}

ConfirmProvider.displayName = 'ConfirmProvider'

export default ConfirmProvider
export { ConfirmProvider }
