import { createRef, useState } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Pagination from './Pagination'
import { renderWithTheme } from './test/render'

const ControlledPagination = () => {
  const [page, setPage] = useState(1)

  const handleChange = (_event: unknown, nextPage: number) => {
    setPage(nextPage)
  }

  return <Pagination count={5} page={page} onChange={handleChange} />
}

describe('Pagination', () => {
  it('renders page buttons and marks the current page', () => {
    renderWithTheme(<Pagination count={5} page={2} />)

    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'page 2' })).toHaveAttribute('aria-current', 'page')
  })

  it('calls onChange when a page is selected', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    renderWithTheme(<Pagination count={5} page={1} onChange={handleChange} />)

    await user.click(screen.getByRole('button', { name: 'Go to page 3' }))
    expect(handleChange).toHaveBeenCalledTimes(1)
    expect(handleChange.mock.calls[0]?.[1]).toBe(3)
  })

  it('updates the selected page in controlled usage', async () => {
    const user = userEvent.setup()

    renderWithTheme(<ControlledPagination />)

    await user.click(screen.getByRole('button', { name: 'Go to page 4' }))
    expect(screen.getByRole('button', { name: 'page 4' })).toHaveAttribute('aria-current', 'page')
  })

  it('shows first and last buttons when requested', () => {
    renderWithTheme(<Pagination count={8} page={3} showFirstButton showLastButton />)

    expect(screen.getByRole('button', { name: 'Go to first page' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Go to last page' })).toBeInTheDocument()
  })

  it('supports the themed soft variant', () => {
    renderWithTheme(<Pagination count={3} page={1} variant='soft' color='success' />)

    expect(screen.getByRole('button', { name: 'page 1' })).toBeInTheDocument()
  })

  it('forwards the ref to the navigation element', () => {
    const ref = createRef<HTMLElement>()

    renderWithTheme(<Pagination ref={ref} count={3} page={1} />)

    expect(ref.current).toBeInstanceOf(HTMLElement)
  })
})
