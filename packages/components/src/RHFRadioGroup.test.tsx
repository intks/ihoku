import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import Radio from './Radio';
import RHFRadioGroup from './RHFRadioGroup';
import { renderWithTheme } from './test/render';

const options = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
];

const ControlForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, handleSubmit, watch } = useForm<{ plan: string }>({
    defaultValues: { plan: 'free' },
  });

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <RHFRadioGroup
        control={control}
        name="plan"
        label="Plan"
        options={options}
        disabled={disabled}
        rules={{ required: 'Plan is required' }}
      />
      <div data-testid="value">{watch('plan')}</div>
      <button type="submit">Submit</button>
    </form>
  );
};

const ProviderForm = () => {
  const methods = useForm<{ plan: string }>({
    defaultValues: { plan: '' },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(() => undefined)}>
        <RHFRadioGroup name="plan" label="Plan" rules={{ required: 'Plan is required' }}>
          <Radio value="free" inputProps={{ 'aria-label': 'Free' }} />
          <Radio value="pro" inputProps={{ 'aria-label': 'Pro' }} />
        </RHFRadioGroup>
        <div data-testid="value">{methods.watch('plan')}</div>
        <button type="submit">Submit</button>
      </form>
    </FormProvider>
  );
};

describe('RHFRadioGroup', () => {
  it('renders the initial selected option', () => {
    renderWithTheme(<ControlForm />);

    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('free');
  });

  it('updates form state when the user selects another option', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('radio', { name: 'Pro' }));

    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('pro');
  });

  it('shows a validation error after submit', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Plan is required')).toBeInTheDocument();
    expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true');
  });

  it('works with FormProvider and custom children when control is omitted', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    await user.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(screen.getByTestId('value')).toHaveTextContent('pro');
  });

  it('does not change form state when disabled', () => {
    renderWithTheme(<ControlForm disabled />);

    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(pro).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked();
    expect(screen.getByTestId('value')).toHaveTextContent('free');
  });
});
