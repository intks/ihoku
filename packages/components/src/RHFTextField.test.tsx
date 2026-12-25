import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormProvider, useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

import RHFTextField from './RHFTextField'
import { renderWithTheme } from './test/render'

const Form = ({ onFieldChange }: { onFieldChange?: (value: string) => void }) => {
  const { control, setError } = useForm<{ email: string }>({
    defaultValues: { email: '' },
  })

  return (
    <form>
      <RHFTextField
        control={control}
        name="email"
        label="Email"
        onFieldChange={(event) => onFieldChange?.(event.target.value)}
      />
      <button type="button" onClick={() => setError('email', { type: 'required', message: 'Email is required' })}>
        Validate
      </button>
    </form>
  )
}

describe('RHFTextField', () => {
  it('updates the form value as the user types', async () => {
    const user = userEvent.setup()
    const handleFieldChange = vi.fn()

    renderWithTheme(<Form onFieldChange={handleFieldChange} />)

    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'a@b.co')
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveValue('a@b.co')
    expect(handleFieldChange).toHaveBeenLastCalledWith('a@b.co')
  })

  it('shows the validation error after submit', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Form />)

    await user.click(screen.getByRole('button', { name: 'Validate' }))
    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup()

    const ProviderForm = () => {
      const methods = useForm<{ email: string }>({
        defaultValues: { email: '' },
      })

      return (
        <FormProvider {...methods}>
          <form>
            <RHFTextField name="email" label="Email" />
            <div data-testid="value">{methods.watch('email')}</div>
          </form>
        </FormProvider>
      )
    }

    renderWithTheme(<ProviderForm />)

    await user.type(screen.getByRole('textbox', { name: 'Email' }), 'a@b.co')
    expect(screen.getByTestId('value')).toHaveTextContent('a@b.co')
  })
})
