import type { SVGProps } from 'react'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  width: '1em',
  height: '1em',
} as const

export const FillEye = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M12 5c-5 0-9.27 3.11-11 7 1.73 3.89 6 7 11 7s9.27-3.11 11-7c-1.73-3.89-6-7-11-7zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' />
  </svg>
)

export const FillEyeOff = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M2.1 3.51 3.51 2.1l18.39 18.39-1.41 1.41-3.11-3.11A12.7 12.7 0 0 1 12 19c-5 0-9.27-3.11-11-7a13.2 13.2 0 0 1 4.18-5.16L2.1 3.51zM12 7a5 5 0 0 1 4.9 6.06l-1.56-1.56A3 3 0 0 0 12.5 8.66L10.94 7.1A5 5 0 0 1 12 7zm0-2c5 0 9.27 3.11 11 7a13.3 13.3 0 0 1-3.22 4.31l-1.43-1.43A11.2 11.2 0 0 0 20.74 12C19.18 8.98 15.8 7 12 7c-.7 0-1.38.08-2.03.22L8.4 5.65A12.6 12.6 0 0 1 12 5z' />
  </svg>
)

export const OutlineAdd = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z' />
  </svg>
)

export const OutlineChevronDown = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z' />
  </svg>
)

export const OutlineChevronLeft = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z' />
  </svg>
)

export const OutlineChevronRight = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z' />
  </svg>
)

export const OutlineMore = (props: SVGProps<SVGSVGElement>) => (
  <svg {...iconProps} {...props}>
    <path d='M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z' />
  </svg>
)
