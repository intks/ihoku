import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ToggleButtonGroup from './ToggleButtonGroup'
import { renderWithTheme } from './test/render'

class MockIntersectionObserver {
  observe = vi.fn()
  disconnect = vi.fn()
  unobserve = vi.fn()
  takeRecords = vi.fn()
  root = null
  rootMargin = ''
  thresholds = []
}

describe('ToggleButtonGroup', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('renders option labels and helper text, then reports selection', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(
      <ToggleButtonGroup
        exclusive
        value="day"
        onChange={handleChange}
        options={[
          { label: 'Day', value: 'day', helperText: 'Daily' },
          { label: 'Week', value: 'week', helperText: 'Weekly' },
        ]}
      />,
    )

    expect(screen.getByText('Day')).toBeInTheDocument()
    expect(screen.getByText('Weekly')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'toggle-button-day' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'toggle-button-week' }))
    expect(handleChange).toHaveBeenCalled()
  })

  it('disables the whole group and individual options', () => {
    renderWithTheme(
      <ToggleButtonGroup
        disabled
        options={[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week', disabled: true },
        ]}
      />,
    )

    expect(screen.getByRole('button', { name: 'toggle-button-day' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'toggle-button-week' })).toBeDisabled()
  })

  it('renders custom children from a render prop', () => {
    renderWithTheme(
      <ToggleButtonGroup options={[{ label: 'Day', value: 'day' }]}>
        {({ option }) => <span>custom-{String(option.value)}</span>}
      </ToggleButtonGroup>,
    )

    expect(screen.getByText('custom-day')).toBeInTheDocument()
  })

  it('shows scroll controls when scrollable', () => {
    renderWithTheme(
      <ToggleButtonGroup
        scrollable
        options={[
          { label: 'Day', value: 'day' },
          { label: 'Week', value: 'week' },
        ]}
      />,
    )

    expect(screen.getByRole('button', { name: 'Scroll left' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Scroll right' })).toBeDisabled()
  })
})
