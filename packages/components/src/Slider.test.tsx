import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Slider from './Slider'
import { renderWithTheme } from './test/render'

describe('Slider', () => {
  it('renders a slider with label, helper text, and formatted value', () => {
    renderWithTheme(
      <Slider
        label="Volume"
        helperText="Adjust output"
        showValue
        value={40}
        formatValue={(value) => `${value} dB`}
        onChange={() => undefined}
      />,
    )

    expect(screen.getByRole('slider', { name: 'Volume' })).toHaveAttribute('aria-valuenow', '40')
    expect(screen.getByText('Volume')).toBeInTheDocument()
    expect(screen.getByText('40 dB')).toBeInTheDocument()
    expect(screen.getByText('Adjust output')).toBeInTheDocument()
  })

  it('updates the accessible value when the controlled value changes', () => {
    const { rerender } = renderWithTheme(<Slider value={10} min={0} max={20} step={5} onChange={() => undefined} />)

    const slider = screen.getByRole('slider')
    expect(slider).toHaveAttribute('aria-valuenow', '10')
    expect(slider).toHaveAttribute('aria-valuemin', '0')
    expect(slider).toHaveAttribute('aria-valuemax', '20')

    rerender(<Slider value={15} min={0} max={20} step={5} onChange={() => undefined} />)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '15')
  })

  it('shows a range label when value is an array', () => {
    renderWithTheme(<Slider label="Price" showValue value={[10, 40]} onChange={() => undefined} />)
    expect(screen.getByText('10 - 40')).toBeInTheDocument()
  })

  it('forwards the ref to the slider root', () => {
    const ref = createRef<HTMLSpanElement>()
    renderWithTheme(<Slider ref={ref} defaultValue={0} />)
    expect(ref.current).toBeInstanceOf(HTMLSpanElement)
  })
})
