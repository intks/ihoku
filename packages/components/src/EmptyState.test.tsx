import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Button from './Button'
import EmptyState from './EmptyState'
import { renderWithTheme } from './test/render'

describe('EmptyState', () => {
  it('renders title, description, and a default illustration', () => {
    renderWithTheme(<EmptyState title='No projects' description='Create a project to get started.' />)

    expect(screen.getByRole('heading', { name: 'No projects' })).toBeInTheDocument()
    expect(screen.getByText('Create a project to get started.')).toBeInTheDocument()
    expect(document.querySelector('svg')).toBeInTheDocument()
  })

  it('renders a custom icon and action buttons', async () => {
    const user = userEvent.setup()
    const handleCreate = vi.fn()
    const handleImport = vi.fn()

    renderWithTheme(
      <EmptyState
        icon={<span>Inbox</span>}
        title='Inbox zero'
        action={
          <Button variant='contained' onClick={handleCreate}>
            Create
          </Button>
        }
        secondaryAction={<Button onClick={handleImport}>Import</Button>}
      />
    )

    expect(screen.getByText('Inbox')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Create' }))
    await user.click(screen.getByRole('button', { name: 'Import' }))

    expect(handleCreate).toHaveBeenCalledTimes(1)
    expect(handleImport).toHaveBeenCalledTimes(1)
  })

  it('supports the compact size variant', () => {
    renderWithTheme(<EmptyState compact title='No results' />)

    expect(screen.getByRole('heading', { name: 'No results' })).toBeInTheDocument()
  })

  it('forwards the ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(<EmptyState ref={ref} title='Empty' />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
