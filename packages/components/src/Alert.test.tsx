import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Alert from './Alert'
import { renderWithTheme } from './test/render'

describe('Alert', () => {
  it('renders title, content, and severity role', () => {
    renderWithTheme(
      <Alert severity="success" title="Saved">
        Changes were stored.
      </Alert>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Saved')
    expect(screen.getByRole('alert')).toHaveTextContent('Changes were stored.')
  })

  it('shows a close button only when closable and calls onClose', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    const { rerender } = renderWithTheme(
      <Alert severity="warning" onClose={handleClose}>
        Hidden close
      </Alert>,
    )
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument()

    rerender(
      <Alert severity="warning" closable onClose={handleClose}>
        Closable
      </Alert>,
    )

    await user.click(screen.getByRole('button', { name: /close/i }))
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('forwards the ref to the alert root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(
      <Alert ref={ref} severity="info">
        Info
      </Alert>,
    )
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
