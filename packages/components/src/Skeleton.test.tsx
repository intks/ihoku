import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import Skeleton from './Skeleton'
import { renderWithTheme } from './test/render'

describe('Skeleton', () => {
  it('renders a single text skeleton and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = renderWithTheme(<Skeleton ref={ref} width={120} />)

    expect(container.querySelectorAll('.MuiSkeleton-root')).toHaveLength(1)
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })

  it('renders multiple text lines and shortens the last line', () => {
    const { container } = renderWithTheme(<Skeleton lines={3} />)
    const lines = container.querySelectorAll('.MuiSkeleton-root')

    expect(lines).toHaveLength(3)
    expect(lines[2]).toHaveStyle({ width: '80%' })
  })

  it('renders a circular skeleton using the provided size', () => {
    const { container } = renderWithTheme(<Skeleton circular width={48} />)
    const skeleton = container.querySelector('.MuiSkeleton-circular')

    expect(skeleton).toBeInTheDocument()
    expect(skeleton).toHaveStyle({ width: '48px', height: '48px' })
  })
})
