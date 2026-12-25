import { forwardRef } from 'react'

import type { PaginationProps as MuiPaginationProps } from '@mui/material'
import { Pagination as MuiPagination } from '@mui/material'

declare module '@mui/material/Pagination' {
  interface PaginationPropsVariantOverrides {
    soft: true
  }

  interface PaginationPropsColorOverrides {
    info: true
    success: true
    warning: true
    error: true
  }
}

export type PaginationProps = MuiPaginationProps

const Pagination = forwardRef<HTMLElement, PaginationProps>((props, ref) => {
  return <MuiPagination ref={ref} {...props} />
})

Pagination.displayName = 'Pagination'

export default Pagination
