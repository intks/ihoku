import type { ReactNode } from 'react'
import { forwardRef } from 'react'

import type { StepperProps as MuiStepperProps, SxProps, Theme } from '@mui/material'
import { Box, Step, StepLabel, Stepper as MuiStepper, Typography } from '@mui/material'

export interface StepItem {
  /**
   * Step title.
   */
  label: ReactNode
  /**
   * Supporting text shown under the label, or as vertical step content.
   */
  description?: ReactNode
  /**
   * Optional hint such as `Optional`.
   */
  optional?: ReactNode
  /**
   * Marks the step as failed.
   */
  error?: boolean
  /**
   * Custom step icon.
   */
  icon?: ReactNode
  /**
   * Override the completed state.
   */
  completed?: boolean
  /**
   * Disable the step.
   */
  disabled?: boolean
}

type StepperBaseProps = Pick<MuiStepperProps, 'alternativeLabel' | 'nonLinear' | 'connector' | 'orientation'>

export interface StepperProps extends StepperBaseProps {
  /**
   * Ordered steps.
   */
  steps: StepItem[]
  /**
   * Zero-based active step index.
   */
  activeStep?: number
  /**
   * Fired when a step is selected. Enables clickable steps.
   */
  onStepClick?: (index: number) => void
  sx?: SxProps<Theme>
  className?: string
}

const renderOptional = (step: StepItem, orientation: StepperProps['orientation']) => {
  if (step.optional) {
    return typeof step.optional === 'string' ? (
      <Typography variant='caption' color='text.secondary'>
        {step.optional}
      </Typography>
    ) : (
      step.optional
    )
  }

  if (orientation !== 'vertical' && step.description) {
    return typeof step.description === 'string' ? (
      <Typography variant='caption' color='text.secondary'>
        {step.description}
      </Typography>
    ) : (
      step.description
    )
  }

  return undefined
}

const Stepper = forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      steps,
      activeStep = 0,
      orientation = 'horizontal',
      alternativeLabel = false,
      nonLinear = false,
      connector,
      onStepClick,
      sx,
      className,
    },
    ref
  ) => {
    const isVertical = orientation === 'vertical'
    const isClickable = Boolean(onStepClick) || nonLinear

    const handleStepClick = (index: number) => {
      onStepClick?.(index)
    }

    return (
      <MuiStepper
        ref={ref}
        className={className}
        activeStep={activeStep}
        orientation={orientation}
        alternativeLabel={alternativeLabel}
        nonLinear={nonLinear || Boolean(onStepClick)}
        connector={connector}
        sx={sx}
      >
        {steps.map((step, index) => {
          const optional = renderOptional(step, orientation)

          return (
            <Step key={`step-${index}`} completed={step.completed} disabled={step.disabled}>
              <StepLabel
                error={step.error}
                optional={optional}
                icon={step.icon}
                onClick={isClickable && !step.disabled ? () => handleStepClick(index) : undefined}
                sx={isClickable && !step.disabled ? { cursor: 'pointer' } : undefined}
              >
                {step.label}
              </StepLabel>
              {isVertical && step.description ? (
                <Box sx={{ ml: 4.5, mt: 0.5, mb: 1 }}>
                  {typeof step.description === 'string' ? (
                    <Typography variant='body2' color='text.secondary'>
                      {step.description}
                    </Typography>
                  ) : (
                    step.description
                  )}
                </Box>
              ) : null}
            </Step>
          )
        })}
      </MuiStepper>
    )
  }
)

Stepper.displayName = 'Stepper'

export default Stepper
