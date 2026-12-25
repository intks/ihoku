import type { ReactNode } from 'react'
import { forwardRef } from 'react'

import type { SxProps, Theme } from '@mui/material'
import { Box, Typography } from '@mui/material'

export type EmptyStateSize = 'small' | 'medium' | 'large'

export interface EmptyStateProps {
  /**
   * Icon or illustration shown above the title.
   */
  icon?: ReactNode
  /**
   * Empty-state heading.
   */
  title?: ReactNode
  /**
   * Supporting description.
   */
  description?: ReactNode
  /**
   * Primary action.
   */
  action?: ReactNode
  /**
   * Secondary action shown next to the primary action.
   */
  secondaryAction?: ReactNode
  /**
   * Visual density. `small` is the compact variant.
   */
  size?: EmptyStateSize
  /**
   * Compact layout. Equivalent to `size='small'`.
   */
  compact?: boolean
  /**
   * Extra content rendered below the actions.
   */
  children?: ReactNode
  sx?: SxProps<Theme>
  className?: string
}

const DefaultEmptyIcon = () => (
  <svg viewBox='0 0 64 64' width='1em' height='1em' fill='none' aria-hidden>
    <rect x='8' y='16' width='48' height='36' rx='6' stroke='currentColor' strokeWidth='3' />
    <path d='M8 28h48' stroke='currentColor' strokeWidth='3' />
    <path d='M24 40h16' stroke='currentColor' strokeWidth='3' strokeLinecap='round' />
  </svg>
)

const sizeStyles: Record<
  EmptyStateSize,
  { py: number; px: number; iconSize: number; titleVariant: 'subtitle1' | 'h6' | 'h5'; gap: number }
> = {
  small: { py: 3, px: 2, iconSize: 32, titleVariant: 'subtitle1', gap: 1 },
  medium: { py: 6, px: 3, iconSize: 48, titleVariant: 'h6', gap: 1.5 },
  large: { py: 8, px: 4, iconSize: 64, titleVariant: 'h5', gap: 2 },
}

const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      icon,
      title,
      description,
      action,
      secondaryAction,
      size = 'medium',
      compact = false,
      children,
      sx,
      className,
    },
    ref
  ) => {
    const resolvedSize = compact ? 'small' : size
    const styles = sizeStyles[resolvedSize]
    const hasActions = Boolean(action || secondaryAction)

    return (
      <Box
        ref={ref}
        className={className}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          py: styles.py,
          px: styles.px,
          gap: styles.gap,
          ...sx,
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            color: 'text.disabled',
            fontSize: styles.iconSize,
            lineHeight: 0,
          }}
        >
          {icon ?? <DefaultEmptyIcon />}
        </Box>

        {title && (
          <Typography variant={styles.titleVariant} component='h2' color='text.primary'>
            {title}
          </Typography>
        )}

        {description && (
          <Typography variant='body2' color='text.secondary' sx={{ maxWidth: 420 }}>
            {description}
          </Typography>
        )}

        {hasActions && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mt: 0.5 }}>
            {secondaryAction}
            {action}
          </Box>
        )}

        {children}
      </Box>
    )
  }
)

EmptyState.displayName = 'EmptyState'

export default EmptyState
