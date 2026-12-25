import type { ChangeEvent } from 'react'
import type { Control, FieldValues, RegisterOptions } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import type { SwitchProps } from './Switch'
import Switch from './Switch'
import useRHFControl from './useRHFControl'

export interface RHFSwitchProps extends Omit<SwitchProps, 'checked' | 'defaultChecked' | 'onChange' | 'value'> {
  control?: Control<FieldValues>
  name: string
  rules?: RegisterOptions
  onFieldChange?: (event: ChangeEvent<HTMLInputElement>, checked: boolean) => void
}

const RHFSwitch = ({ control, name, rules, helperText, onFieldChange, ...others }: RHFSwitchProps) => {
  const resolvedControl = useRHFControl(control)

  return (
    <Controller
      control={resolvedControl}
      name={name}
      rules={rules}
      render={({ field, fieldState: { error } }) => {
        return (
          <Switch
            {...others}
            name={field.name}
            checked={Boolean(field.value)}
            disabled={others.disabled || field.disabled}
            error={!!error}
            helperText={error?.message || helperText}
            onBlur={field.onBlur}
            onChange={(event, checked) => {
              field.onChange(checked)
              onFieldChange?.(event, checked)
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

export default RHFSwitch
