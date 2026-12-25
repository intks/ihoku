import type { ReactNode } from 'react'
import { forwardRef } from 'react'

import type { InputAdornmentProps as MuiInputAdornmentProps } from '@mui/material'
import { InputAdornment as MuiInputAdornment } from '@mui/material'
import { typographyClasses } from '@mui/material/Typography'

export interface InputAdornmentProps extends MuiInputAdornmentProps {
  multiline?: boolean
  error?: boolean
  children: ReactNode
}

const InputAdornment = forwardRef<HTMLDivElement, InputAdornmentProps>(
  ({ position, multiline = false, error = false, children, sx, ...others }, ref) => {
    return (
      <MuiInputAdornment
        ref={ref}
        position={position}
        sx={{
          ...(position === 'end' && { mr: 0 }),
          ...(multiline && { alignSelf: 'end' }),
          [`.${typographyClasses.root}`]: {
            typography: position === 'end' ? 'caption' : 'body1',
            ...(error ? { color: 'error.main' } : {}),
          },
          ...sx,
        }}
        {...others}
      >
        {children}
      </MuiInputAdornment>
    )
  }
)

InputAdornment.displayName = 'InputAdornment'

export default InputAdornment
