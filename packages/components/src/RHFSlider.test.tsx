import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormProvider, useForm } from 'react-hook-form';
import { describe, expect, it } from 'vitest';

import RHFSlider from './RHFSlider';
import { renderWithTheme } from './test/render';

const ControlForm = ({ disabled = false }: { disabled?: boolean }) => {
  const { control, handleSubmit, watch } = useForm<{ volume: number }>({
    defaultValues: { volume: 20 },
  });

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <RHFSlider
        control={control}
        name="volume"
        label="Volume"
        min={0}
        max={40}
        step={5}
        disabled={disabled}
        rules={{ min: { value: 25, message: 'Volume must be at least 25' } }}
      />
      <div data-testid="value">{watch('volume')}</div>
      <button type="submit">Submit</button>
    </form>
  );
};

const RangeForm = () => {
  const { control, watch } = useForm<{ price: number[] }>({
    defaultValues: { price: [10, 40] },
  });

  return (
    <form>
      <RHFSlider control={control} name="price" label="Price" min={0} max={50} />
      <div data-testid="value">{watch('price').join('-')}</div>
    </form>
  );
};

const ProviderForm = () => {
  const methods = useForm<{ volume: number }>({
    defaultValues: { volume: 10 },
  });

  return (
    <FormProvider {...methods}>
      <form>
        <RHFSlider name="volume" label="Volume" min={0} max={40} step={5} />
        <div data-testid="value">{methods.watch('volume')}</div>
      </form>
    </FormProvider>
  );
};

describe('RHFSlider', () => {
  it('renders the initial numeric value', () => {
    renderWithTheme(<ControlForm />);

    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '20');
    expect(screen.getByTestId('value')).toHaveTextContent('20');
  });

  it('updates form state when the user changes the slider', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    const slider = screen.getByRole('slider');
    slider.focus();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByTestId('value')).toHaveTextContent('25');
    expect(slider).toHaveAttribute('aria-valuenow', '25');
  });

  it('shows a validation error after submit', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ControlForm />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Volume must be at least 25')).toBeInTheDocument();
    expect(screen.getByRole('slider')).toHaveAttribute('aria-invalid', 'true');
  });

  it('supports range values', () => {
    renderWithTheme(<RangeForm />);

    const sliders = screen.getAllByRole('slider');
    expect(sliders).toHaveLength(2);
    expect(sliders[0]).toHaveAttribute('aria-valuenow', '10');
    expect(sliders[1]).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByTestId('value')).toHaveTextContent('10-40');
  });

  it('works with FormProvider when control is omitted', async () => {
    const user = userEvent.setup();
    renderWithTheme(<ProviderForm />);

    const slider = screen.getByRole('slider');
    slider.focus();
    await user.keyboard('{ArrowRight}');

    expect(screen.getByTestId('value')).toHaveTextContent('15');
  });

  it('does not change form state when disabled', () => {
    renderWithTheme(<ControlForm disabled />);

    const slider = screen.getByRole('slider');
    expect(slider).toBeDisabled();
    expect(screen.getByTestId('value')).toHaveTextContent('20');
  });
});
