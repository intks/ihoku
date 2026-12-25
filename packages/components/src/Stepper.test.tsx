import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Stepper from './Stepper'
import type { StepItem } from './Stepper'
import { renderWithTheme } from './test/render'

const steps: StepItem[] = [
  { label: 'Account', description: 'Create credentials' },
  { label: 'Profile', optional: 'Optional' },
  { label: 'Review', error: true },
]

describe('Stepper', () => {
  it('renders horizontal steps with the active step marked', () => {
    renderWithTheme(<Stepper steps={steps} activeStep={1} />)

    expect(screen.getByText('Account')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('Optional')).toBeInTheDocument()
    expect(screen.getByText('Review')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('renders vertical descriptions for every step', () => {
    renderWithTheme(<Stepper steps={steps} activeStep={0} orientation='vertical' />)

    expect(screen.getByText('Create credentials')).toBeInTheDocument()
  })

  it('supports alternative labels', () => {
    const { container } = renderWithTheme(<Stepper steps={steps} alternativeLabel />)

    expect(container.querySelector('.MuiStepper-alternativeLabel')).toBeInTheDocument()
  })

  it('calls onStepClick when a step label is activated', async () => {
    const user = userEvent.setup()
    const handleStepClick = vi.fn()

    renderWithTheme(<Stepper steps={steps} activeStep={0} onStepClick={handleStepClick} />)

    await user.click(screen.getByText('Profile'))
    expect(handleStepClick).toHaveBeenCalledWith(1)
  })

  it('renders a custom icon', () => {
    renderWithTheme(
      <Stepper
        steps={[{ label: 'Done', icon: <span>★</span> }, { label: 'Next' }]}
        activeStep={0}
      />
    )

    expect(screen.getByText('★')).toBeInTheDocument()
  })

  it('forwards the ref to the stepper root', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(<Stepper ref={ref} steps={steps} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
