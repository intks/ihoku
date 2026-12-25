import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Badge from './Badge'
import { renderWithTheme } from './test/render'

describe('Badge', () => {
  it('shows badge content, max overflow, and zero handling', () => {
    const { rerender } = renderWithTheme(
      <Badge badgeContent={4}>
        <span>Inbox</span>
      </Badge>,
    )
    expect(screen.getByText('4')).toBeInTheDocument()

    rerender(
      <Badge badgeContent={120} max={99}>
        <span>Inbox</span>
      </Badge>,
    )
    expect(screen.getByText('99+')).toBeInTheDocument()

    rerender(
      <Badge badgeContent={0} showZero>
        <span>Inbox</span>
      </Badge>,
    )
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('renders a dot variant and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    const { container } = renderWithTheme(
      <Badge ref={ref} dot>
        <span>Status</span>
      </Badge>,
    )

    expect(container.querySelector('.MuiBadge-dot')).toBeInTheDocument()
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})
