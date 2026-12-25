import { createRef, useState } from 'react'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import ComboBox, { type Option } from './ComboBox'
import { renderWithTheme } from './test/render'

const options: Option[] = [
  { label: 'Alpha', value: 'alpha' },
  { label: 'Beta', value: 'beta' },
]

const ControlledComboBox = ({
  multiple,
  hasSelectAll,
  onFieldChange,
}: {
  multiple?: boolean
  hasSelectAll?: boolean
  onFieldChange?: (value: Option | Option[]) => void
}) => {
  const [value, setValue] = useState<Option | Option[] | null>(multiple || hasSelectAll ? [] : null)

  return (
    <ComboBox
      id="people"
      label="People"
      options={options}
      value={value}
      multiple={multiple}
      hasSelectAll={hasSelectAll}
      onFieldChange={(next) => {
        setValue(next)
        onFieldChange?.(next)
      }}
    />
  )
}

describe('ComboBox', () => {
  it('opens the listbox and selects a single option', async () => {
    const user = userEvent.setup()
    const handleFieldChange = vi.fn()

    renderWithTheme(<ControlledComboBox onFieldChange={handleFieldChange} />)

    await user.click(screen.getByRole('combobox', { name: 'People' }))
    await user.click(screen.getByRole('option', { name: 'Beta' }))

    expect(handleFieldChange).toHaveBeenCalledWith({ label: 'Beta', value: 'beta' })
    expect(screen.getByRole('combobox', { name: 'People' })).toHaveValue('Beta')
  })

  it('supports multiple selection with checkboxes', async () => {
    const user = userEvent.setup()
    const handleFieldChange = vi.fn()

    renderWithTheme(<ControlledComboBox multiple onFieldChange={handleFieldChange} />)

    await user.click(screen.getByRole('combobox', { name: 'People' }))
    await user.click(screen.getByRole('option', { name: 'Alpha' }))

    expect(handleFieldChange).toHaveBeenCalledWith([{ label: 'Alpha', value: 'alpha' }])
    expect(screen.getAllByText('Alpha').length).toBeGreaterThan(0)
  })

  it('selects every option from the All row', async () => {
    const user = userEvent.setup()
    const handleFieldChange = vi.fn()

    renderWithTheme(<ControlledComboBox hasSelectAll onFieldChange={handleFieldChange} />)

    await user.click(screen.getByRole('combobox', { name: 'People' }))
    await user.click(screen.getByRole('option', { name: 'All' }))

    expect(handleFieldChange).toHaveBeenCalledWith(options)
  })

  it('shows helper text, disabled state, and empty options', async () => {
    const user = userEvent.setup()

    renderWithTheme(
      <ComboBox
        id="empty"
        label="Empty"
        options={[]}
        value={null}
        helperText="Pick later"
        noOptionsText="Nothing here"
        disabled
      />,
    )

    expect(screen.getByText('Pick later')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Empty' })).toBeDisabled()

    renderWithTheme(
      <ComboBox id="empty-open" label="Open empty" options={[]} value={null} noOptionsText="Nothing here" />,
    )
    await user.click(screen.getByRole('combobox', { name: 'Open empty' }))
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })

  it('forwards the ref to the autocomplete root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<ComboBox ref={ref} id="ref-box" options={options} value={null} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })

  it('renders grouped options', async () => {
    const user = userEvent.setup()
    renderWithTheme(
      <ComboBox
        id="grouped"
        label="Grouped"
        value={null}
        options={[
          { label: 'Alpha', value: 'alpha', groupLabel: 'Letters' },
          { label: 'One', value: 'one', groupLabel: 'Numbers' },
        ]}
      />,
    )

    await user.click(screen.getByRole('combobox', { name: 'Grouped' }))
    const listbox = screen.getByRole('listbox')
    expect(within(listbox).getByText('Letters')).toBeInTheDocument()
    expect(within(listbox).getByText('Numbers')).toBeInTheDocument()
  })
})
