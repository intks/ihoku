import type { ChangeEvent } from 'react'
import { forwardRef, useState } from 'react'

import type {
  InputProps as MuiInputProps,
  BaseTextFieldProps,
  FilledTextFieldProps,
  OutlinedTextFieldProps,
} from '@mui/material'
import { TextField as MuiTextField, SvgIcon } from '@mui/material'

import IconButton from './IconButton'
import InputAdornment from './InputAdornment'
import { FillEye, FillEyeOff } from './icons'

type InputProps = MuiInputProps | FilledTextFieldProps['InputProps'] | OutlinedTextFieldProps['InputProps']

export interface TextFieldProps extends BaseTextFieldProps {
  label?: string
  value?: unknown
  error?: boolean
  helperText?: string
  multiline?: boolean
  maxRows?: number
  minRows?: number
  /**
   * If a value is provided, an Adornment with length restriction will be displayed.
   * @default undefined
   */
  maxLength?: number
  /**
   * This onChange event receives the onchange event type from InputProps, OutlinedInputProps, and FilledInputProps.
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
  /**
   * Props applied to the Input element. It will be a FilledInput, OutlinedInput or Input component depending on the variant prop value.
   */
  InputProps?: InputProps
}

const TextField = forwardRef<HTMLDivElement, TextFieldProps>(
  ({ value, maxLength, multiline, label, error, helperText, InputProps, type, ...others }, ref) => {
    const { endAdornment, ...otherInputProps } = InputProps ?? {}

    const [isShowPassword, setIsShowPassword] = useState(false)
    const handleToggleShowPassword = () => {
      setIsShowPassword((previous) => !previous)
    }

    const isPassword = type === 'password'
    const inputType = isPassword && isShowPassword ? 'text' : type

    return (
      <MuiTextField
        ref={ref}
        fullWidth
        multiline={multiline}
        label={label}
        helperText={helperText}
        error={error}
        value={value}
        type={inputType}
        InputProps={{
          endAdornment: (
            <>
              {typeof maxLength === 'number' && (
                <InputAdornment position='end' multiline={multiline} error={!!error}>
                  {`${typeof value === 'string' || Array.isArray(value) ? value.length : 0}/${maxLength}`}
                </InputAdornment>
              )}

              {isPassword && (
                <InputAdornment position='end'>
                  <IconButton
                    onClick={handleToggleShowPassword}
                    edge='end'
                    aria-label={isShowPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={isShowPassword}
                  >
                    <SvgIcon component={isShowPassword ? FillEye : FillEyeOff} />
                  </IconButton>
                </InputAdornment>
              )}

              {endAdornment}
            </>
          ),
          ...otherInputProps,
        }}
        {...others}
      />
    )
  }
)

TextField.displayName = 'TextField'

export default TextField
