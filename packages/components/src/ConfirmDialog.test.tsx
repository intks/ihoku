import { createRef } from 'react'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import ConfirmDialog from './ConfirmDialog'
import { ConfirmProvider, useConfirm } from './ConfirmProvider'
import { renderWithProvider, renderWithTheme } from './test/render'

describe('ConfirmDialog', () => {
  afterEach(() => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    document.documentElement.style.overflow = ''
  })

  it('renders title, description, and action labels', () => {
    renderWithTheme(
      <ConfirmDialog
        open
        title='Delete project'
        description='This cannot be undone.'
        confirmText='Delete'
        cancelText='Keep'
        onConfirm={() => undefined}
        onCancel={() => undefined}
      />
    )

    expect(screen.getByRole('dialog', { name: 'Delete project' })).toBeInTheDocument()
    expect(screen.getByText('This cannot be undone.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Keep' })).toBeInTheDocument()
  })

  it('calls confirm and cancel handlers', async () => {
    const user = userEvent.setup()
    const handleConfirm = vi.fn()
    const handleCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog open title='Save changes' onConfirm={handleConfirm} onCancel={handleCancel} />
    )

    await user.click(screen.getByRole('button', { name: 'Confirm' }))
    expect(handleConfirm).toHaveBeenCalledTimes(1)

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(handleCancel).toHaveBeenCalledTimes(1)
  })

  it('cancels on Escape', async () => {
    const user = userEvent.setup()
    const handleCancel = vi.fn()

    renderWithTheme(<ConfirmDialog open title='Leave page' onConfirm={() => undefined} onCancel={handleCancel} />)

    await user.keyboard('{Escape}')
    expect(handleCancel).toHaveBeenCalledTimes(1)
  })

  it('shows a loading confirm button and blocks cancel while an async confirm is pending', async () => {
    const user = userEvent.setup()
    let resolveConfirm: (() => void) | undefined
    const handleConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveConfirm = resolve
        })
    )
    const handleCancel = vi.fn()

    renderWithTheme(
      <ConfirmDialog open title='Publish' confirmText='Publish' onConfirm={handleConfirm} onCancel={handleCancel} />
    )

    await user.click(screen.getByRole('button', { name: 'Publish' }))
    expect(screen.getByRole('button', { name: 'Publish' })).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()

    await user.keyboard('{Escape}')
    expect(handleCancel).not.toHaveBeenCalled()

    resolveConfirm?.()
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Publish' })).not.toHaveAttribute('aria-busy')
    })
  })

  it('locks body scroll while open and restores it on unmount', () => {
    document.body.style.overflow = 'scroll'

    const { unmount } = renderWithProvider(
      <ConfirmDialog open title='Confirm' onConfirm={() => undefined} onCancel={() => undefined} />
    )

    expect(document.body.style.overflow).toBe('hidden')
    unmount()
    expect(document.body.style.overflow).toBe('scroll')
  })

  it('forwards the ref to the dialog root', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(
      <ConfirmDialog ref={ref} open title='Confirm' onConfirm={() => undefined} onCancel={() => undefined} />
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})

const ConfirmTrigger = ({
  onResult,
  onConfirm,
}: {
  onResult: (value: boolean) => void
  onConfirm?: () => void | Promise<void>
}) => {
  const confirm = useConfirm()

  const handleClick = async () => {
    const result = await confirm({
      title: 'Delete item',
      description: 'This cannot be undone.',
      confirmText: 'Delete',
      severity: 'danger',
      onConfirm,
    })
    onResult(result)
  }

  return (
    <button type='button' onClick={handleClick}>
      Ask
    </button>
  )
}

describe('useConfirm', () => {
  afterEach(() => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    document.documentElement.style.overflow = ''
  })

  it('resolves true after confirm and false after cancel', async () => {
    const user = userEvent.setup()
    const handleResult = vi.fn()

    renderWithTheme(
      <ConfirmProvider>
        <ConfirmTrigger onResult={handleResult} />
      </ConfirmProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Ask' }))
    expect(await screen.findByRole('dialog', { name: 'Delete item' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Delete' }))
    await waitFor(() => {
      expect(handleResult).toHaveBeenCalledWith(true)
    })
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: 'Delete item' })).not.toBeInTheDocument()
    })

    await user.click(screen.getByRole('button', { name: 'Ask' }))
    await user.click(await screen.findByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(handleResult).toHaveBeenCalledWith(false)
    })
  })

  it('waits for async onConfirm before resolving', async () => {
    const user = userEvent.setup()
    const handleResult = vi.fn()
    let resolveConfirm: (() => void) | undefined

    renderWithTheme(
      <ConfirmProvider>
        <ConfirmTrigger
          onResult={handleResult}
          onConfirm={() =>
            new Promise<void>((resolve) => {
              resolveConfirm = resolve
            })
          }
        />
      </ConfirmProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Ask' }))
    await user.click(await screen.findByRole('button', { name: 'Delete' }))
    expect(handleResult).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute('aria-busy', 'true')

    resolveConfirm?.()
    await waitFor(() => {
      expect(handleResult).toHaveBeenCalledWith(true)
    })
  })

  it('is available from WebUiProvider', async () => {
    const user = userEvent.setup()
    const handleResult = vi.fn()

    renderWithProvider(<ConfirmTrigger onResult={handleResult} />)

    await user.click(screen.getByRole('button', { name: 'Ask' }))
    await user.click(await screen.findByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(handleResult).toHaveBeenCalledWith(false)
    })
  })

  it('throws when useConfirm is used outside a provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const Broken = () => {
      useConfirm()
      return null
    }

    expect(() => renderWithTheme(<Broken />)).toThrow(
      'useConfirm must be used within a ConfirmProvider or WebUiProvider'
    )

    consoleError.mockRestore()
  })

  it('resolves false when the provider unmounts with an open confirm', async () => {
    const user = userEvent.setup()
    const handleResult = vi.fn()

    const { unmount } = renderWithProvider(<ConfirmTrigger onResult={handleResult} />)

    await user.click(screen.getByRole('button', { name: 'Ask' }))
    expect(await screen.findByRole('dialog', { name: 'Delete item' })).toBeInTheDocument()
    expect(document.body.style.overflow).toBe('hidden')

    unmount()
    await waitFor(() => {
      expect(handleResult).toHaveBeenCalledWith(false)
    })
    expect(document.body.style.overflow).not.toBe('hidden')
  })
})
