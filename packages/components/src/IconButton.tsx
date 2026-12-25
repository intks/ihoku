import { forwardRef } from 'react'

import type { IconButtonProps as MuiIconButtonProps } from '@mui/material'
import { IconButton as MuiIconButton } from '@mui/material'

export type IconButtonProps = MuiIconButtonProps

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>((props, ref) => {
  return <MuiIconButton ref={ref} {...props} />
})

IconButton.displayName = 'IconButton'

export default IconButton
