import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Radio, { RadioGroupComponent as RadioGroup } from './Radio'
import { renderWithTheme } from './test/render'

describe('Radio', () => {
  it('selects a labeled radio and shows helper text', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(<Radio label="Email" helperText="Preferred contact" name="contact" value="email" onChange={handleChange} />)

    const radio = screen.getByRole('radio', { name: 'Email' })
    expect(screen.getByText('Preferred contact')).toBeInTheDocument()

    await user.click(radio)
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(radio).toBeChecked()
  })

  it('forwards the ref to the radio button', () => {
    const ref = createRef<HTMLButtonElement>()
    renderWithTheme(<Radio ref={ref} inputProps={{ 'aria-label': 'plain' }} />)
    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})

describe('RadioGroup', () => {
  it('renders options and reports the selected value', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(
      <RadioGroup
        name="plan"
        label="Plan"
        helperText="Choose one"
        defaultValue="free"
        onChange={handleChange}
        options={[
          { value: 'free', label: 'Free' },
          { value: 'pro', label: 'Pro' },
          { value: 'team', label: 'Team', disabled: true },
        ]}
      />,
    )

    expect(screen.getByRole('radiogroup', { name: 'Plan' })).toBeInTheDocument()
    expect(screen.getByText('Plan')).toBeInTheDocument()
    expect(screen.getByText('Choose one')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'Team' })).toBeDisabled()

    await user.click(screen.getByRole('radio', { name: 'Pro' }))
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
  })

  it('renders custom children instead of options', () => {
    renderWithTheme(
      <RadioGroup name="custom" defaultValue="a">
        <Radio value="a" inputProps={{ 'aria-label': 'A' }} />
        <Radio value="b" inputProps={{ 'aria-label': 'B' }} />
      </RadioGroup>,
    )

    expect(screen.getByRole('radio', { name: 'A' })).toBeChecked()
    expect(screen.getByRole('radio', { name: 'B' })).not.toBeChecked()
  })
})
