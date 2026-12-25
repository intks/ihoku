import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Switch from './Switch'
import { renderWithTheme } from './test/render'

describe('Switch', () => {
  it('toggles from the label and exposes helper text', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(<Switch label="Notifications" helperText="Email alerts" onChange={handleChange} />)

    const switchControl = screen.getByRole('switch', { name: 'Notifications' })
    expect(switchControl).not.toBeChecked()
    expect(screen.getByText('Email alerts')).toBeInTheDocument()

    await user.click(switchControl)
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(switchControl).toBeChecked()
  })

  it('honors disabled and controlled checked props', () => {
    renderWithTheme(<Switch checked disabled label="locked" onChange={() => undefined} />)

    const switchControl = screen.getByRole('switch', { name: 'locked' })
    expect(switchControl).toBeChecked()
    expect(switchControl).toBeDisabled()
  })

  it('forwards the ref to the switch button', () => {
    const ref = createRef<HTMLButtonElement>()
    renderWithTheme(<Switch ref={ref} inputProps={{ 'aria-label': 'plain' }} />)
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})
