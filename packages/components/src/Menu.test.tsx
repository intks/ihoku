import { createRef, useState } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Menu from './Menu'
import { renderWithTheme } from './test/render'

const MenuHarness = ({
  onItemClick,
  onClose,
}: {
  onItemClick?: () => void
  onClose?: () => void
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  return (
    <>
      <button type="button" onClick={(event) => setAnchorEl(event.currentTarget)}>
        Open menu
      </button>
      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => {
          setAnchorEl(null)
          onClose?.()
        }}
        items={[
          { label: 'Edit', onClick: onItemClick },
          { label: 'Delete', divider: true, disabled: false },
          { label: 'Archive', disabled: true },
        ]}
      />
    </>
  )
}

describe('Menu', () => {
  it('opens items, invokes the item handler, and closes', async () => {
    const user = userEvent.setup()
    const handleItemClick = vi.fn()
    const handleClose = vi.fn()

    renderWithTheme(<MenuHarness onItemClick={handleItemClick} onClose={handleClose} />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('menu')).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: 'Archive' })).toHaveAttribute('aria-disabled', 'true')

    await user.click(screen.getByRole('menuitem', { name: 'Edit' }))
    expect(handleItemClick).toHaveBeenCalledTimes(1)
    expect(handleClose).toHaveBeenCalled()
  })

  it('renders custom children instead of items', async () => {
    const user = userEvent.setup()
    const Harness = () => {
      const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
      return (
        <>
          <button type="button" onClick={(event) => setAnchorEl(event.currentTarget)}>
            Open custom
          </button>
          <Menu open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={() => setAnchorEl(null)}>
            <div>Custom content</div>
          </Menu>
        </>
      )
    }

    renderWithTheme(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Open custom' }))
    expect(screen.getByText('Custom content')).toBeInTheDocument()
  })

  it('forwards the ref when open', async () => {
    const user = userEvent.setup()
    const ref = createRef<HTMLDivElement>()
    const Harness = () => {
      const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
      return (
        <>
          <button type="button" onClick={(event) => setAnchorEl(event.currentTarget)}>
            Open ref
          </button>
          <Menu ref={ref} open={Boolean(anchorEl)} anchorEl={anchorEl} items={[{ label: 'One' }]} />
        </>
      )
    }

    renderWithTheme(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Open ref' }))
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
