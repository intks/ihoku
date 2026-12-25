import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Select from './Select'
import { renderWithTheme } from './test/render'

describe('Select', () => {
  it('renders options and reports the selected value', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(
      <Select
        label='Fruit'
        value=''
        onChange={handleChange}
        options={[
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' },
        ]}
      />
    )

    await user.click(screen.getByRole('combobox', { name: 'Fruit' }))
    await user.click(screen.getByRole('option', { name: 'Banana' }))

    expect(handleChange).toHaveBeenCalled()
    expect(handleChange.mock.calls[0]?.[0].target.value).toBe('banana')
  })

  it('shows helper text associated with the field', () => {
    renderWithTheme(
      <Select label='Fruit' value='' helperText='Required' options={[{ value: 'apple', label: 'Apple' }]} />
    )

    expect(screen.getByText('Required')).toBeInTheDocument()
  })
})
