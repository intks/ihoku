import type { ReactNode } from 'react'
import { forwardRef, useState } from 'react'

import type { ButtonProps } from './Button'
import Button from './Button'
import Dialog from './Dialog'
import type { DialogProps } from './Dialog'

export type ConfirmSeverity = 'info' | 'warning' | 'danger'

export interface ConfirmDialogProps
  extends Pick<DialogProps, 'open' | 'width' | 'sx' | 'fullScreen' | 'maxWidth' | 'enabledBackdropClick'> {
  /**
   * Dialog title.
   */
  title?: ReactNode
  /**
   * Supporting description. Strings use the dialog description slot.
   */
  description?: ReactNode
  /**
   * Extra body content under the description.
   */
  children?: ReactNode
  /**
   * Confirm button label.
   */
  confirmText?: string
  /**
   * Cancel button label.
   */
  cancelText?: string
  /**
   * Confirm button color. Overrides the color derived from `severity`.
   */
  confirmColor?: ButtonProps['color']
  /**
   * Visual intent. `danger` maps to the error color.
   */
  severity?: ConfirmSeverity
  /**
   * Shows a loading state on the confirm button and blocks dismissal.
   */
  loading?: boolean
  /**
   * Confirm handler. May return a promise; the dialog stays busy until it settles.
   */
  onConfirm: () => void | Promise<void>
  /**
   * Cancel or dismiss handler.
   */
  onCancel: () => void
}

const severityColorMap: Record<ConfirmSeverity, NonNullable<ButtonProps['color']>> = {
  info: 'primary',
  warning: 'warning',
  danger: 'error',
}

const ConfirmDialog = forwardRef<HTMLDivElement, ConfirmDialogProps>(
  (
    {
      open,
      title = 'Please confirm',
      description,
      children,
      confirmText = 'Confirm',
      cancelText = 'Cancel',
      confirmColor,
      severity = 'info',
      loading,
      onConfirm,
      onCancel,
      width,
      sx,
      fullScreen,
      maxWidth,
      enabledBackdropClick = false,
    },
    ref
  ) => {
    const [pending, setPending] = useState(false)
    const isLoading = loading ?? pending
    const resolvedConfirmColor = confirmColor ?? severityColorMap[severity]
    const stringDescription = typeof description === 'string' ? description : undefined
    const nodeDescription = typeof description === 'string' ? undefined : description

    const handleCancel = () => {
      if (isLoading) {
        return
      }

      onCancel()
    }

    const handleConfirm = async () => {
      if (isLoading) {
        return
      }

      const result = onConfirm()

      if (!result || typeof result.then !== 'function') {
        return
      }

      setPending(true)

      try {
        await result
      } catch {
        // Keep the dialog open so the caller can retry or cancel.
      } finally {
        setPending(false)
      }
    }

    return (
      <Dialog
        ref={ref}
        open={open}
        onClose={handleCancel}
        title={title}
        description={stringDescription}
        width={width}
        sx={sx}
        fullScreen={fullScreen}
        maxWidth={maxWidth}
        enabledBackdropClick={enabledBackdropClick}
        actions={
          <>
            <Button color='inherit' onClick={handleCancel} disabled={isLoading}>
              {cancelText}
            </Button>
            <Button variant='contained' color={resolvedConfirmColor} loading={isLoading} onClick={handleConfirm}>
              {confirmText}
            </Button>
          </>
        }
      >
        {nodeDescription}
        {children}
      </Dialog>
    )
  }
)

ConfirmDialog.displayName = 'ConfirmDialog'

export default ConfirmDialog
