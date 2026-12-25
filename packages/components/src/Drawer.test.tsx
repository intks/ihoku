import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import Drawer from './Drawer'
import { renderWithTheme } from './test/render'

describe('Drawer', () => {
  afterEach(() => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    document.documentElement.style.overflow = ''
  })

  it('renders title, description, and labelled dialog semantics', () => {
    renderWithTheme(
      <Drawer open title='Filters' description='Narrow the current result set.' onClose={() => undefined}>
        Body
      </Drawer>
    )

    const dialog = screen.getByRole('dialog', { name: 'Filters' })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByText('Narrow the current result set.')).toBeInTheDocument()
    expect(screen.getByText('Body')).toBeInTheDocument()
  })

  it('closes on Escape and the close button', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    renderWithTheme(
      <Drawer open title='Filters' onClose={handleClose}>
        Body
      </Drawer>
    )

    await user.keyboard('{Escape}')
    expect(handleClose).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(handleClose).toHaveBeenCalledTimes(2)
  })

  it('does not close on Escape when disableEscapeKeyDown is set', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    renderWithTheme(
      <Drawer open title='Filters' disableEscapeKeyDown onClose={handleClose}>
        Body
      </Drawer>
    )

    await user.keyboard('{Escape}')
    expect(handleClose).not.toHaveBeenCalled()
  })

  it('renders action buttons', async () => {
    const user = userEvent.setup()
    const handleApply = vi.fn()

    renderWithTheme(
      <Drawer
        open
        title='Filters'
        onClose={() => undefined}
        actions={[
          { label: 'Reset' },
          { label: 'Apply', onClick: handleApply, variant: 'contained' },
        ]}
      >
        Body
      </Drawer>
    )

    await user.click(screen.getByRole('button', { name: 'Apply' }))
    expect(handleApply).toHaveBeenCalledTimes(1)
  })

  it('forwards the ref to the drawer root', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(
      <Drawer ref={ref} open title='Filters' onClose={() => undefined}>
        Body
      </Drawer>
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('restores body scroll when an open drawer unmounts', () => {
    document.body.style.overflow = 'auto'

    const { unmount } = renderWithTheme(
      <Drawer open title='Filters' onClose={() => undefined}>
        Body
      </Drawer>
    )

    expect(document.body.style.overflow).toBe('hidden')
    unmount()
    expect(document.body.style.overflow).toBe('auto')
  })
})
