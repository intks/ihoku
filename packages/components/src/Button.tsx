import { forwardRef } from 'react'

import type { ButtonProps as MuiButtonProps } from '@mui/material'
import { CircularProgress, Button as MuiButton } from '@mui/material'

export interface ButtonProps extends MuiButtonProps {
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const { disabled, loading = false, children, startIcon, ...rest } = props

  return (
    <MuiButton
      ref={ref}
      disabled={disabled || loading}
      startIcon={!loading && startIcon}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <>
          <span style={{ opacity: 0 }}>{children}</span>
          <CircularProgress sx={{ position: 'absolute' }} color='inherit' size='1rem' aria-hidden />
        </>
      ) : (
        children
      )}
    </MuiButton>
  )
})

Button.displayName = 'Button'

export default Button
