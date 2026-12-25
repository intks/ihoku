import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import RHFSelect from './RHFSelect';
import { renderWithTheme } from './test/render';

const options = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
];

const ControlForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, handleSubmit, watch } = useForm<{ role: string }>({
    defaultValues: { role: 'editor' },
  });

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <RHFSelect
        control={control}
        name="role"
        label="Role"
        options={options}
        disabled={disabled}
        rules={{ required: 'Role is required' }}
      />
      <div data-testid="value">{watch('role')}</div>
      <button type="submit">Submit</button>
    </form>
  );
};

const ProviderForm = () => {
  const methods = useForm<{ role: string }>({
    defaultValues: { role: '' },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(() => undefined)}>
        <RHFSelect name="role" label="Role" options={options} rules={{ required: 'Role is required' }} />
        <div data-testid="value">{methods.watch('role')}</div>
        <button type="submit">Submit</button>
      </form>
    </FormProvider>
  );
};

describe('RHFSelect', () => {
  it('renders the initial value from form state', () => {
    renderWithTheme(<ControlForm />);

    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveTextContent('Editor');
    expect(screen.getByTestId('value')).toHaveTextContent('editor');
  });

  it('updates form state when the user selects an option', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('combobox', { name: 'Role' }));
    await user.click(screen.getByRole('option', { name: 'Admin' }));

    expect(screen.getByTestId('value')).toHaveTextContent('admin');
    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveTextContent('Admin');
  });

  it('shows a validation error after submit', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Role is required')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    await user.click(screen.getByRole('combobox', { name: 'Role' }));
    await user.click(screen.getByRole('option', { name: 'Admin' }));

    expect(screen.getByTestId('value')).toHaveTextContent('admin');
  });

  it('does not change form state when disabled', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm disabled />);

    expect(screen.getByRole('combobox', { name: 'Role' })).toHaveAttribute('aria-disabled', 'true');
    await user.click(screen.getByRole('combobox', { name: 'Role' }));
    expect(screen.queryByRole('option', { name: 'Admin' })).not.toBeInTheDocument();
    expect(screen.getByTestId('value')).toHaveTextContent('editor');
  });
});
