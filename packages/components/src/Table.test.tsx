import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Table from './Table'
import type { TableColumn } from './Table'
import { renderWithTheme } from './test/render'

interface UserRow {
  id: string
  name: string
  role: string
}

const columns: TableColumn<UserRow>[] = [
  { id: 'name', label: 'Name' },
  { id: 'role', label: 'Role', render: (row) => <strong>{row.role}</strong> },
]

const rows: UserRow[] = [
  { id: '1', name: 'Ada', role: 'Admin' },
  { id: '2', name: 'Grace', role: 'Editor' },
]

describe('Table', () => {
  it('renders typed columns, rows, and custom cell content', () => {
    renderWithTheme(<Table aria-label='Users' columns={columns} rows={rows} getRowId={(row) => row.id} />)

    expect(screen.getByRole('table', { name: 'Users' })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument()
    expect(screen.getByText('Ada')).toBeInTheDocument()
    expect(screen.getByText('Admin')).toBeInTheDocument()
    expect(screen.getByText('Grace')).toBeInTheDocument()
  })

  it('shows skeleton rows while loading', () => {
    const { container } = renderWithTheme(
      <Table aria-label='Users' columns={columns} rows={rows} loading loadingRowCount={3} />
    )

    expect(screen.getByRole('table', { name: 'Users' })).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelectorAll('.MuiSkeleton-root')).toHaveLength(6)
    expect(screen.queryByText('Ada')).not.toBeInTheDocument()
  })

  it('renders the default empty state when there are no rows', () => {
    renderWithTheme(<Table columns={columns} rows={[]} />)

    expect(screen.getByRole('heading', { name: 'No data' })).toBeInTheDocument()
  })

  it('renders a custom empty state node and EmptyState props', () => {
    const { rerender } = renderWithTheme(
      <Table columns={columns} rows={[]} emptyState={<span>Nothing here</span>} />
    )

    expect(screen.getByText('Nothing here')).toBeInTheDocument()

    rerender(<Table columns={columns} rows={[]} emptyState={{ title: 'No users', description: 'Invite someone.' }} />)

    expect(screen.getByRole('heading', { name: 'No users' })).toBeInTheDocument()
    expect(screen.getByText('Invite someone.')).toBeInTheDocument()
  })

  it('calls onRowClick from pointer and keyboard activation', async () => {
    const user = userEvent.setup()
    const handleRowClick = vi.fn()

    renderWithTheme(
      <Table columns={columns} rows={rows} getRowId={(row) => row.id} onRowClick={handleRowClick} />
    )

    await user.click(screen.getByText('Ada'))
    expect(handleRowClick).toHaveBeenCalledWith(rows[0], 0)

    const graceRow = screen.getByText('Grace').closest('tr')
    expect(graceRow).toHaveAttribute('tabindex', '0')
    graceRow?.focus()
    await user.keyboard('{Enter}')
    expect(handleRowClick).toHaveBeenCalledWith(rows[1], 1)
  })

  it('forwards the ref to the table container', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(<Table ref={ref} columns={columns} rows={rows} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
