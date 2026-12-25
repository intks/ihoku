import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import IconButton from './IconButton'
import { renderWithTheme } from './test/render'

describe('IconButton', () => {
  it('handles clicks and exposes an accessible name', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    renderWithTheme(
      <IconButton aria-label="Close panel" onClick={handleClick}>
        <span>x</span>
      </IconButton>,
    )

    await user.click(screen.getByRole('button', { name: 'Close panel' }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('can be disabled and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>()
    renderWithTheme(
      <IconButton ref={ref} aria-label="Locked" disabled>
        <span>x</span>
      </IconButton>,
    )

    expect(screen.getByRole('button', { name: 'Locked' })).toBeDisabled()
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })
})
