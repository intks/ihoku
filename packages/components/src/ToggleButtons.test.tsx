import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import ToggleButtons from './ToggleButtons'
import { renderWithTheme } from './test/render'

const ListIcon = () => <svg data-testid="list-icon" />
const GridIcon = () => <svg data-testid="grid-icon" />

describe('ToggleButtons', () => {
  it('renders icon actions with accessible names and reports the next value', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(
      <ToggleButtons
        value="list"
        onChange={handleChange}
        actions={[
          { label: 'List view', value: 'list', icon: ListIcon },
          { label: 'Grid view', value: 'grid', icon: GridIcon },
        ]}
      />,
    )

    expect(screen.getByRole('button', { name: 'List view' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('list-icon')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Grid view' }))
    expect(handleChange).toHaveBeenCalledWith('grid')
  })

  it('does not emit a change when the active exclusive button is clicked again', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(
      <ToggleButtons
        value="list"
        onChange={handleChange}
        actions={[{ label: 'List view', value: 'list', icon: ListIcon }]}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'List view' }))
    expect(handleChange).not.toHaveBeenCalled()
  })
})
