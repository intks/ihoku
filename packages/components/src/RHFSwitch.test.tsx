import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import RHFSwitch from './RHFSwitch';
import { renderWithTheme } from './test/render';

const ControlForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, handleSubmit, watch } = useForm<{ alerts: boolean }>({
    defaultValues: { alerts: false },
  });

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <RHFSwitch
        control={control}
        name="alerts"
        label="Email alerts"
        disabled={disabled}
        rules={{ validate: (value) => value === true || 'Alerts must be enabled' }}
      />
      <div data-testid="value">{String(watch('alerts'))}</div>
      <button type="submit">Submit</button>
    </form>
  );
};

const ProviderForm = () => {
  const methods = useForm<{ alerts: boolean }>({
    defaultValues: { alerts: true },
  });

  return (
    <FormProvider {...methods}>
      <form>
        <RHFSwitch name="alerts" label="Email alerts" />
        <div data-testid="value">{String(methods.watch('alerts'))}</div>
      </form>
    </FormProvider>
  );
};

describe('RHFSwitch', () => {
  it('renders the initial boolean value', () => {
    renderWithTheme(<ControlForm />);

    expect(screen.getByRole('switch', { name: 'Email alerts' })).not.toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });

  it('updates form state when the user toggles the switch', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('switch', { name: 'Email alerts' }));

    expect(screen.getByRole('switch', { name: 'Email alerts' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('true');
  });

  it('shows a validation error after submit', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Alerts must be enabled')).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: 'Email alerts' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    expect(screen.getByRole('switch', { name: 'Email alerts' })).toBeChecked();
    await user.click(screen.getByRole('switch', { name: 'Email alerts' }));
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });

  it('does not change form state when disabled', () => {
    renderWithTheme(<ControlForm disabled />);

    const switchControl = screen.getByRole('switch', { name: 'Email alerts' });
    expect(switchControl).toBeDisabled();
    expect(switchControl).not.toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('false');
  });
});
