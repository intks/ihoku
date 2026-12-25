import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Chip from './Chip'
import { renderWithTheme } from './test/render'

describe('Chip', () => {
  it('renders a label and becomes clickable when onClick is provided', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    renderWithTheme(<Chip label="Filter" onClick={handleClick} />)

    await user.click(screen.getByText('Filter'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('supports delete, disabled, and selected styling', async () => {
    const user = userEvent.setup()
    const handleDelete = vi.fn()

    const { rerender } = renderWithTheme(<Chip label="Tag" onDelete={handleDelete} />)
    await user.click(screen.getByTestId('CancelIcon'))
    expect(handleDelete).toHaveBeenCalledTimes(1)

    rerender(<Chip label="Tag" disabled />)
    expect(screen.getByText('Tag').closest('.MuiChip-root')).toHaveClass('Mui-disabled')

    rerender(<Chip label="Tag" selected />)
    expect(screen.getByText('Tag').closest('.MuiChip-root')).toHaveStyle({ color: 'rgb(255, 255, 255)' })
  })

  it('forwards the ref to the chip root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<Chip ref={ref} label="Ref" />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
