import type { MouseEvent, ReactElement, ReactNode } from 'react'
import { Children, cloneElement, forwardRef, isValidElement } from 'react'

import type { BreadcrumbsProps as MuiBreadcrumbsProps } from '@mui/material'
import { Box, Breadcrumbs as MuiBreadcrumbs, Link, Typography } from '@mui/material'

export interface BreadcrumbItem {
  /**
   * Visible label for the crumb.
   */
  label: ReactNode
  /**
   * Optional destination. The last item is rendered as the current page.
   */
  href?: string
  /**
   * Click handler for interactive crumbs.
   */
  onClick?: (event: MouseEvent<HTMLElement>) => void
  /**
   * Optional leading icon.
   */
  icon?: ReactNode
}

type BreadcrumbsBaseProps = Pick<
  MuiBreadcrumbsProps,
  'sx' | 'separator' | 'maxItems' | 'itemsBeforeCollapse' | 'itemsAfterCollapse' | 'expandText' | 'className'
>

export interface BreadcrumbsProps extends BreadcrumbsBaseProps {
  /**
   * Ergonomic crumb list. Ignored when `children` is provided.
   */
  items?: BreadcrumbItem[]
  /**
   * Custom crumb nodes. Overrides `items`.
   */
  children?: ReactNode
}

const crumbContentSx = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.75,
} as const

const BreadcrumbContent = ({ icon, label }: Pick<BreadcrumbItem, 'icon' | 'label'>) => (
  <Box component='span' sx={crumbContentSx}>
    {icon}
    {label}
  </Box>
)

const markCurrentChild = (child: ReactNode, isCurrent: boolean) => {
  if (!isCurrent || !isValidElement(child)) {
    return child
  }

  return cloneElement(child as ReactElement<{ 'aria-current'?: string }>, {
    'aria-current': 'page',
  })
}

const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, children, sx, separator = '/', ...others }, ref) => {
    const childArray = Children.toArray(children)
    const lastChildIndex = childArray.length - 1

    return (
      <MuiBreadcrumbs ref={ref} aria-label='breadcrumb' separator={separator} sx={sx} {...others}>
        {children
          ? childArray.map((child, index) => markCurrentChild(child, index === lastChildIndex))
          : items?.map((item, index) => {
              const isCurrent = index === (items.length ?? 0) - 1
              const content = <BreadcrumbContent icon={item.icon} label={item.label} />

              if (isCurrent) {
                return (
                  <Typography key={`breadcrumb-${index}`} color='text.primary' aria-current='page'>
                    {content}
                  </Typography>
                )
              }

              if (item.href) {
                return (
                  <Link
                    key={`breadcrumb-${index}`}
                    href={item.href}
                    underline='hover'
                    color='inherit'
                    onClick={item.onClick}
                  >
                    {content}
                  </Link>
                )
              }

              if (item.onClick) {
                return (
                  <Link
                    key={`breadcrumb-${index}`}
                    component='button'
                    type='button'
                    underline='hover'
                    color='inherit'
                    onClick={item.onClick}
                    sx={{
                      background: 'none',
                      border: 0,
                      p: 0,
                      cursor: 'pointer',
                      font: 'inherit',
                    }}
                  >
                    {content}
                  </Link>
                )
              }

              return (
                <Typography key={`breadcrumb-${index}`} color='text.secondary'>
                  {content}
                </Typography>
              )
            })}
      </MuiBreadcrumbs>
    )
  }
)

Breadcrumbs.displayName = 'Breadcrumbs'

export default Breadcrumbs
