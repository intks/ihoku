import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ToastProvider, useToast } from './ToastProvider'
import { renderWithTheme } from './test/render'

const ToastDemo = () => {
  const { addToast } = useToast()

  return (
    <button type='button' onClick={() => addToast({ message: 'Saved', type: 'success' })}>
      Notify
    </button>
  )
}

describe('ToastProvider', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows a toast from useToast', async () => {
    const user = userEvent.setup()

    renderWithTheme(
      <ToastProvider>
        <ToastDemo />
      </ToastProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Notify' }))
    expect(await screen.findByText('Saved')).toBeInTheDocument()
  })

  it('throws when useToast is used outside the provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() => renderWithTheme(<ToastDemo />)).toThrow('useToast must be used within a ToastProvider')

    consoleError.mockRestore()
  })
})
