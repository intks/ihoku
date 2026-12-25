import type { ChangeEvent } from 'react'
import type { Control, FieldValues, RegisterOptions } from 'react-hook-form'
import { Controller } from 'react-hook-form'

import type { TextFieldProps } from './TextField'
import TextField from './TextField'
import useRHFControl from './useRHFControl'

export interface RHFTextFieldProps extends TextFieldProps {
  control?: Control<FieldValues>
  name: string
  rules?: RegisterOptions
  helperTextEnabled?: boolean
  onFieldChange?: (value: ChangeEvent<HTMLInputElement>) => void
}

const RHFTextField = ({
  control,
  name,
  rules,
  helperText,
  helperTextEnabled = true,
  onFieldChange,
  ...others
}: RHFTextFieldProps) => {
  const resolvedControl = useRHFControl(control)

  return (
    <Controller
      control={resolvedControl}
      name={name}
      rules={rules}
      render={({ field: { onChange, ...restField }, fieldState: { error } }) => {
        return (
          <TextField
            error={!!error}
            helperText={(helperTextEnabled ? error?.message : '') || helperText}
            onChange={(value) => {
              onChange(value)
              onFieldChange?.(value)
            }}
            {...restField}
            {...others}
          />
        )
      }}
    />
  )
}

export default RHFTextField
