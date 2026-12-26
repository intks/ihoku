import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import RHFCheckbox from './RHFCheckbox';
import { renderWithTheme } from './test/render';

const ControlForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, handleSubmit, watch } = useForm<{ terms: boolean }>({
    defaultValues: { terms: false },
  });

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <RHFCheckbox
        control={control}
        name="terms"
        label="Accept terms"
        disabled={disabled}
        rules={{ validate: (value) => value === true || 'Terms are required' }}
      />
      <div data-testid="value">{String(watch('terms'))}</div>
      <button type="submit">Submit</button>
    </form>
  );
};

const ProviderForm = () => {
  const methods = useForm<{ terms: boolean }>({
    defaultValues: { terms: true },
  });

  return (
    <FormProvider {...methods}>
      <form>
        <RHFCheckbox name="terms" label="Accept terms" />
        <div data-testid="value">{String(methods.watch('terms'))}</div>
      </form>
    </FormProvider>
  );
};

describe('RHFCheckbox', () => {
  it('renders the initial boolean value', () => {
    renderWithTheme(<ControlForm />);

    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).not.toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });

  it('updates form state when the user toggles the checkbox', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('checkbox', { name: 'Accept terms' }));

    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('true');
  });

  it('shows a validation error after submit', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Terms are required')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    expect(screen.getByRole('checkbox', { name: 'Accept terms' })).toBeChecked();
    await user.click(screen.getByRole('checkbox', { name: 'Accept terms' }));
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });

  it('does not change form state when disabled', () => {
    renderWithTheme(<ControlForm disabled />);

    const checkbox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });
});
