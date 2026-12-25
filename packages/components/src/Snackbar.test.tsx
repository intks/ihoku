import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Snackbar from './Snackbar'
import { renderWithTheme } from './test/render'

describe('Snackbar', () => {
  it('renders a plain message when open', () => {
    renderWithTheme(<Snackbar open message="Copied" />)
    expect(screen.getByText('Copied')).toBeInTheDocument()
  })

  it('wraps content in an alert when severity is provided and can close', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    renderWithTheme(
      <Snackbar open severity="error" closable onClose={handleClose}>
        Upload failed
      </Snackbar>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Upload failed')
    await user.click(screen.getByRole('button', { name: /close/i }))
    expect(handleClose).toHaveBeenCalled()
  })

  it('does not render content when closed', () => {
    renderWithTheme(<Snackbar open={false} message="Hidden" />)
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument()
  })

  it('forwards the ref to the snackbar root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<Snackbar ref={ref} open message="Ref" />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
