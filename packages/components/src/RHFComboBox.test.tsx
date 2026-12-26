import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormProvider, useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

import RHFComboBox from './RHFComboBox'
import { renderWithTheme } from './test/render'

const options = [
  { label: 'Alpha', value: 'alpha' },
  { label: 'Beta', value: 'beta' },
]

const Form = () => {
  const { control, setError, watch } = useForm<{ person: { label: string; value: string } | Record<string, never> }>({
    defaultValues: { person: {} },
  })

  return (
    <form>
      <RHFComboBox control={control} name="person" label="Person" options={options} />
      <div data-testid="selected">{watch('person') && 'value' in watch('person') ? watch('person').value : ''}</div>
      <button type="button" onClick={() => setError('person', { type: 'required', message: 'Person is required' })}>
        Validate
      </button>
    </form>
  )
}

describe('RHFComboBox', () => {
  it('writes the selected option into form state', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Form />)

    await user.click(screen.getByRole('combobox', { name: 'Person' }))
    await user.click(screen.getByRole('option', { name: 'Alpha' }))

    expect(screen.getByTestId('selected')).toHaveTextContent('alpha')
    expect(screen.getByRole('combobox', { name: 'Person' })).toHaveValue('Alpha')
  })

  it('shows a validation error when submitted empty', async () => {
    const user = userEvent.setup()
    renderWithTheme(<Form />)

    await user.click(screen.getByRole('button', { name: 'Validate' }))
    expect(await screen.findByText('Person is required')).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Person' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup()

    const ProviderForm = () => {
      const methods = useForm<{ person: { label: string; value: string } | Record<string, never> }>({
        defaultValues: { person: {} },
      })

      return (
        <FormProvider {...methods}>
          <form>
            <RHFComboBox name="person" label="Person" options={options} />
            <div data-testid="selected">
              {methods.watch('person') && 'value' in methods.watch('person') ? methods.watch('person').value : ''}
            </div>
          </form>
        </FormProvider>
      )
    }

    renderWithTheme(<ProviderForm />)

    await user.click(screen.getByRole('combobox', { name: 'Person' }))
    await user.click(screen.getByRole('option', { name: 'Alpha' }))
    expect(screen.getByTestId('selected')).toHaveTextContent('alpha')
  })
})
