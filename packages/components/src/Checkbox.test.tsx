import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Checkbox from './Checkbox'
import { renderWithTheme } from './test/render'

describe('Checkbox', () => {
  it('toggles when the label is clicked and reports the change', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(<Checkbox label="Accept terms" helperText="Required" onChange={handleChange} />)

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' })
    expect(checkbox).not.toBeChecked()
    expect(screen.getByText('Required')).toBeInTheDocument()

    await user.click(screen.getByText('Accept terms'))
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(checkbox).toBeChecked()
  })

  it('supports a controlled checked state', () => {
    const { rerender } = renderWithTheme(<Checkbox checked={false} onChange={() => undefined} />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()

    rerender(<Checkbox checked onChange={() => undefined} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('supports a disabled state', () => {
    renderWithTheme(<Checkbox disabled defaultChecked />)
    expect(screen.getByRole('checkbox')).toBeDisabled()
  })

  it('supports an indeterminate state', () => {
    renderWithTheme(<Checkbox indeterminate inputProps={{ 'aria-label': 'partial' }} />)
    expect(screen.getByRole('checkbox', { name: 'partial' })).toHaveAttribute('data-indeterminate', 'true')
  })

  it('forwards the ref to the checkbox button', () => {
    const ref = createRef<HTMLButtonElement>()
    renderWithTheme(<Checkbox ref={ref} inputProps={{ 'aria-label': 'plain' }} />)

    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})
