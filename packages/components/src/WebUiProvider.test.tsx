import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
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
  afterEach(() => {
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
    document.documentElement.style.overflow = ''
  })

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

  it('locks body scroll while dialogs are open and restores the previous overflow', async () => {
    const user = userEvent.setup()
    document.body.style.overflow = 'auto'

    render(
      <WebUiProvider>
        <DialogCount />
      </WebUiProvider>
    )

    expect(document.body.style.overflow).toBe('auto')

    await user.click(screen.getByRole('button', { name: 'Dialogs: 0' }))
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('restores body scroll when the provider unmounts with an open dialog count', async () => {
    const user = userEvent.setup()
    document.body.style.overflow = 'scroll'

    const { unmount } = render(
      <WebUiProvider>
        <DialogCount />
      </WebUiProvider>
    )

    await user.click(screen.getByRole('button', { name: 'Dialogs: 0' }))
    expect(document.body.style.overflow).toBe('hidden')

    unmount()
    expect(document.body.style.overflow).toBe('scroll')
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('renders children when CssBaseline is disabled', () => {
    render(
      <WebUiProvider disableCssBaseline>
        <span>Docs content</span>
      </WebUiProvider>
    )

    expect(screen.getByText('Docs content')).toBeInTheDocument()
  })
})
