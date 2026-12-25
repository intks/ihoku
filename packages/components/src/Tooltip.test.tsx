import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import Tooltip from './Tooltip'
import { renderWithTheme } from './test/render'

describe('Tooltip', () => {
  it('shows the title on hover', async () => {
    const user = userEvent.setup()
    renderWithTheme(
      <Tooltip title="More details">
        <button type="button">Hover me</button>
      </Tooltip>,
    )

    await user.hover(screen.getByRole('button', { name: 'More details' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent('More details')
  })

  it('renders children without a tooltip when disabled or title is empty', async () => {
    const user = userEvent.setup()
    const { rerender } = renderWithTheme(
      <Tooltip title="Hidden" disabled>
        <button type="button">Disabled tip</button>
      </Tooltip>,
    )

    await user.hover(screen.getByRole('button', { name: 'Disabled tip' }))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    rerender(
      <Tooltip title="">
        <button type="button">Empty tip</button>
      </Tooltip>,
    )
    await user.hover(screen.getByRole('button', { name: 'Empty tip' }))
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
  })

  it('can be controlled open', () => {
    renderWithTheme(
      <Tooltip title="Always visible" open>
        <button type="button">Pinned</button>
      </Tooltip>,
    )

    expect(screen.getByRole('tooltip')).toHaveTextContent('Always visible')
  })
})
