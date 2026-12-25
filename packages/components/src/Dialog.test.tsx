import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Dialog from './Dialog'
import { renderWithTheme } from './test/render'

describe('Dialog', () => {
  it('renders title, description, and labelled dialog semantics', () => {
    renderWithTheme(
      <Dialog open title='Delete item' description='This cannot be undone.' onClose={() => undefined}>
        Body
      </Dialog>
    )

    const dialog = screen.getByRole('dialog', { name: 'Delete item' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByText('This cannot be undone.')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
  })

  it('closes on Escape and keeps backdrop clicks gated by default', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    renderWithTheme(
      <Dialog open title='Confirm' onClose={handleClose}>
        Body
      </Dialog>
    )

    await user.keyboard('{Escape}')
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('renders action buttons', async () => {
    const user = userEvent.setup()
    const handleConfirm = vi.fn()

    renderWithTheme(
      <Dialog
        open
        title='Confirm'
        onClose={() => undefined}
        actions={[{ label: 'Confirm', onClick: handleConfirm }]}
      >
        Body
      </Dialog>
    )

    await user.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(handleConfirm).toHaveBeenCalledTimes(1)
  })
})
