import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Divider from './Divider'
import { renderWithTheme } from './test/render'

describe('Divider', () => {
  it('renders a separator and optional centered text', () => {
    const { rerender } = renderWithTheme(<Divider />)
    expect(screen.getByRole('separator')).toBeInTheDocument()

    rerender(<Divider text="OR" />)
    expect(screen.getByText('OR')).toBeInTheDocument()
  })

  it('supports vertical orientation and forwards the ref', () => {
    const ref = createRef<HTMLHRElement>()
    renderWithTheme(<Divider ref={ref} orientation="vertical" flexItem />)

    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})
