import type { ReactNode } from 'react'
import { forwardRef, useId } from 'react'

import type { DrawerProps as MuiDrawerProps, SxProps, Theme } from '@mui/material'
import { Box, Drawer as MuiDrawer, Typography } from '@mui/material'

import Button from './Button'
import type { ButtonProps } from './Button'
import IconButton from './IconButton'
import useOverlayScrollLock from './useOverlayScrollLock'

export interface DrawerActionProps extends ButtonProps {
  label: string
}

type DrawerBaseProps = Pick<
  MuiDrawerProps,
  'sx' | 'children' | 'anchor' | 'variant' | 'container' | 'ModalProps' | 'hideBackdrop' | 'elevation'
>

export interface DrawerProps extends DrawerBaseProps {
  /**
   * Whether the drawer is visible.
   */
  open: boolean
  /**
   * Callback fired when the drawer requests to be closed.
   */
  onClose: () => void
  /**
   * Drawer title.
   */
  title?: ReactNode
  /**
   * Supporting description under the title.
   */
  description?: ReactNode
  /**
   * Footer content. Takes precedence over `actions`.
   */
  footer?: ReactNode
  /**
   * Footer buttons or custom action nodes.
   */
  actions?: DrawerActionProps[] | ReactNode
  /**
   * Whether to hide the close button in the header.
   */
  hideCloseButton?: boolean
  /**
   * Accessible label for the close button.
   */
  closeLabel?: string
  /**
   * Width of left and right drawers.
   */
  width?: string | number
  /**
   * Height of top and bottom drawers.
   */
  height?: string | number
  /**
   * Whether Escape closes the drawer.
   */
  disableEscapeKeyDown?: boolean
  /**
   * Whether clicking the backdrop closes the drawer.
   */
  enabledBackdropClick?: boolean
}

const CloseIcon = () => (
  <svg viewBox='0 0 24 24' fill='currentColor' width='1em' height='1em' aria-hidden>
    <path d='M18.3 5.71 12 12.01 5.7 5.7 4.29 7.11 10.59 13.4 4.29 19.7 5.7 21.11 12 14.82 18.3 21.11 19.71 19.7 13.41 13.4 19.71 7.11z' />
  </svg>
)

const isHorizontalAnchor = (anchor: DrawerProps['anchor']) => anchor === 'left' || anchor === 'right' || !anchor

const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      children,
      footer,
      actions,
      hideCloseButton = false,
      closeLabel = 'Close',
      width = 360,
      height = 320,
      disableEscapeKeyDown = false,
      enabledBackdropClick = true,
      anchor = 'right',
      sx,
      ModalProps,
      ...others
    },
    ref
  ) => {
    const titleId = useId()
    const descriptionId = useId()
    const hasHeader = Boolean(title || description || !hideCloseButton)

    useOverlayScrollLock(open)
    const paperSize: SxProps<Theme> = isHorizontalAnchor(anchor)
      ? { width, maxWidth: '100%' }
      : { height, maxHeight: '100%' }

    const handleClose: NonNullable<MuiDrawerProps['onClose']> = (_event, reason) => {
      if (!enabledBackdropClick && reason === 'backdropClick') {
        return
      }

      if (disableEscapeKeyDown && reason === 'escapeKeyDown') {
        return
      }

      onClose()
    }

    const handleCloseClick = () => {
      onClose()
    }

    return (
      <MuiDrawer
        ref={ref}
        open={open}
        anchor={anchor}
        onClose={handleClose}
        ModalProps={{
          disableEscapeKeyDown,
          disableScrollLock: true,
          ...ModalProps,
        }}
        slotProps={{
          paper: {
            role: 'dialog',
            'aria-modal': true,
            'aria-labelledby': title ? titleId : undefined,
            'aria-describedby': description ? descriptionId : undefined,
            sx: {
              display: 'flex',
              flexDirection: 'column',
              bgcolor: 'background.paper',
              backgroundImage: 'none',
              ...paperSize,
            },
          },
        }}
        sx={sx}
        {...others}
      >
        {hasHeader && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 1,
              px: 3,
              py: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              {title && (
                <Typography id={titleId} variant='h6' component='h2'>
                  {title}
                </Typography>
              )}
              {description && (
                <Typography id={descriptionId} variant='body2' color='text.secondary' sx={{ mt: title ? 0.5 : 0 }}>
                  {description}
                </Typography>
              )}
            </Box>
            {!hideCloseButton && (
              <IconButton aria-label={closeLabel} onClick={handleCloseClick} edge='end' size='small'>
                <CloseIcon />
              </IconButton>
            )}
          </Box>
        )}

        <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto', px: 3, py: 2 }}>{children}</Box>

        {(footer || actions) && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 1.5,
              px: 3,
              py: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            {footer ||
              (Array.isArray(actions)
                ? actions.map(({ label, ...actionOthers }, index) => (
                    <Button key={`drawer-button-${index}`} {...actionOthers}>
                      {label}
                    </Button>
                  ))
                : actions)}
          </Box>
        )}
      </MuiDrawer>
    )
  }
)

Drawer.displayName = 'Drawer'

export default Drawer
