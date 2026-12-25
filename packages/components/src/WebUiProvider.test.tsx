import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'

import WebUiProvider, { useDialogContext } from './WebUiProvider'
import { useToast } from './ToastProvider'

const DialogCount = () => {
  const { openedDialogCount, increaseDialogCount } = useDialogContext()

  return (
    <button type='button' onClick={increaseDialogCount}>
      Dialogs: {openedDialogCount}
    </button>
  )
}

const ToastTrigger = () => {
  const { addToast } = useToast()
  return (
    <button type='button' onClick={() => addToast({ message: 'From provider' })}>
      Toast
    </button>
  )
}

describe('WebUiProvider', () => {
  it('renders children with theme, dialog context, and toast context', async () => {
    const user = userEvent.setup()

    render(
      <WebUiProvider>
        <DialogCount />
        <ToastTrigger />
      </WebUiProvider>
    )

    expect(screen.getByRole('button', { name: 'Dialogs: 0' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Dialogs: 0' }))
    expect(screen.getByRole('button', { name: 'Dialogs: 1' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Toast' }))
    expect(await screen.findByText('From provider')).toBeInTheDocument()
  })
})
