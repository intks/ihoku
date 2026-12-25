import type { Control, FieldValues, RegisterOptions } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import type { SliderProps } from './Slider'
import Slider from './Slider'
import useRHFControl from './useRHFControl'

export interface RHFSliderProps extends Omit<SliderProps, 'value' | 'defaultValue' | 'onChange'> {
  control?: Control<FieldValues>
  name: string
  rules?: RegisterOptions
  onFieldChange?: (value: number | number[]) => void
}

const RHFSlider = ({ control, name, rules, helperText, onFieldChange, ...others }: RHFSliderProps) => {
  const resolvedControl = useRHFControl(control)

  return (
    <Controller
      control={resolvedControl}
      name={name}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        return (
          <Slider
            {...others}
            value={field.value}
            disabled={others.disabled || field.disabled}
            error={!!error}
            helperText={error?.message || helperText}
            onChange={(_event, value) => {
              field.onChange(value)
              onFieldChange?.(value)
            }}
            onChangeCommitted={(_event, value) => {
              field.onBlur()
              others.onChangeCommitted?.(_event, value)
            }}
          />
        )
      }}
    />
  )
}

export default RHFSlider
