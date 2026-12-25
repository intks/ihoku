import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import ActionPopover from './ActionPopover'
import { renderWithTheme } from './test/render'

describe('ActionPopover', () => {
  it('opens the action menu and runs the selected action', async () => {
    const user = userEvent.setup()
    const handleEdit = vi.fn()

    renderWithTheme(<ActionPopover actions={[{ label: 'Edit', onClick: handleEdit }]} />)

    const trigger = screen.getByRole('button', { name: 'more' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }))
    expect(handleEdit).toHaveBeenCalledTimes(1)
  })
})
