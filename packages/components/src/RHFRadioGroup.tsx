import type { ChangeEvent, ReactNode } from 'react'
import type { Control, FieldValues, RegisterOptions } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import type { RadioGroupProps } from './Radio'
import { RadioGroupComponent as RadioGroup } from './Radio'
import useRHFControl from './useRHFControl'

export interface RHFRadioGroupProps extends Omit<RadioGroupProps, 'value' | 'defaultValue' | 'onChange' | 'name'> {
  control?: Control<FieldValues>
  name: string
  rules?: RegisterOptions
  onFieldChange?: (event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode
}

const RHFRadioGroup = ({
  control,
  name,
  rules,
  helperText,
  onFieldChange,
  options,
  children,
  ...others
}: RHFRadioGroupProps) => {
  const resolvedControl = useRHFControl(control)

  return (
    <Controller
      control={resolvedControl}
      name={name}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        return (
          <RadioGroup
            {...others}
            name={field.name}
            value={field.value ?? ''}
            options={options}
            disabled={others.disabled || field.disabled}
            error={!!error}
            helperText={error?.message || helperText}
            onChange={(event) => {
              field.onChange(event.target.value)
              onFieldChange?.(event)
            }}
          >
            {children}
          </RadioGroup>
        )
      }}
    />
  )
}

export default RHFRadioGroup
