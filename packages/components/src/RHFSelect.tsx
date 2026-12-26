import type { Control, FieldValues, RegisterOptions } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import type { SelectProps } from './Select'
import Select from './Select'
import useRHFControl from './useRHFControl'

export interface RHFSelectProps extends Omit<SelectProps, 'value' | 'defaultValue' | 'onChange'> {
  control?: Control<FieldValues>
  name: string
  rules?: RegisterOptions
}

const RHFSelect = ({ control, name, rules, helperText, multiple, ...others }: RHFSelectProps) => {
  const resolvedControl = useRHFControl(control)

  return (
    <Controller
      control={resolvedControl}
      name={name}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        const fallbackValue = multiple ? [] : ''

        return (
          <Select
            {...others}
            name={field.name}
            value={field.value ?? fallbackValue}
            multiple={multiple}
            disabled={others.disabled || field.disabled}
            error={!!error}
            helperText={error?.message || helperText}
            onBlur={field.onBlur}
            onChange={(event) => {
              field.onChange(event.target.value)
            }}
            inputProps={{
              ...others.inputProps,
              'aria-invalid': error ? true : others.inputProps?.['aria-invalid'],
            }}
          />
        )
      }}
    />
  )
}

export default RHFSelect
