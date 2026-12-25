import { createRef, useState } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Popover from './Popover'
import { renderWithTheme } from './test/render'

const PopoverHarness = ({ onClose }: { onClose?: () => void }) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  return (
    <>
      <button type="button" onClick={(event) => setAnchorEl(event.currentTarget)}>
        Open popover
      </button>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => {
          setAnchorEl(null)
          onClose?.()
        }}
      >
        Popover body
      </Popover>
    </>
  )
}

describe('Popover', () => {
  it('shows children when open and closes from the backdrop', async () => {
    const user = userEvent.setup()
    const handleClose = vi.fn()

    renderWithTheme(<PopoverHarness onClose={handleClose} />)

    await user.click(screen.getByRole('button', { name: 'Open popover' }))
    expect(screen.getByText('Popover body')).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(handleClose).toHaveBeenCalled()
  })

  it('can hide the arrow', async () => {
    const user = userEvent.setup()
    const Harness = () => {
      const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
      return (
        <>
          <button type="button" onClick={(event) => setAnchorEl(event.currentTarget)}>
            Open plain
          </button>
          <Popover open={Boolean(anchorEl)} anchorEl={anchorEl} disabledArrow>
            No arrow
          </Popover>
        </>
      )
    }

    renderWithTheme(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Open plain' }))
    expect(screen.getByText('No arrow')).toBeInTheDocument()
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
          <Popover ref={ref} open={Boolean(anchorEl)} anchorEl={anchorEl}>
            Ref body
          </Popover>
        </>
      )
    }

    renderWithTheme(<Harness />)
    await user.click(screen.getByRole('button', { name: 'Open ref' }))
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
