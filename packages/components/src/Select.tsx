import type { ReactNode } from 'react'
import { forwardRef, useId } from 'react'

import type { SelectProps as MuiSelectProps } from '@mui/material'
import { Select as MuiSelect, FormControl, FormLabel, FormHelperText, MenuItem, InputLabel } from '@mui/material'

type SelectBaseProps = Pick<
  MuiSelectProps,
  | 'value'
  | 'onChange'
  | 'disabled'
  | 'error'
  | 'fullWidth'
  | 'size'
  | 'sx'
  | 'multiple'
  | 'renderValue'
  | 'displayEmpty'
  | 'defaultValue'
  | 'name'
  | 'id'
  | 'required'
  | 'onBlur'
  | 'onFocus'
  | 'inputProps'
  | 'MenuProps'
>

export interface SelectOption {
  value: string | number
  label: ReactNode
  disabled?: boolean
}

export interface SelectProps extends SelectBaseProps {
  /**
   * Select label
   */
  label?: string
  /**
   * Helper text displayed below the select
   */
  helperText?: string
  /**
   * Select options
   */
  options?: SelectOption[]
  /**
   * Placeholder text
   */
  placeholder?: string
  /**
   * Whether to show label as InputLabel (floating) or FormLabel (static)
   */
  floatingLabel?: boolean
  /**
   * Custom children (overrides options)
   */
  children?: ReactNode
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      helperText,
      options,
      placeholder,
      floatingLabel = true,
      children,
      error,
      fullWidth = true,
      sx,
      id,
      ...others
    },
    ref
  ) => {
    const generatedId = useId()
    const selectId = id ?? generatedId
    const labelId = `${selectId}-label`
    const helperTextId = `${selectId}-helper-text`

    return (
      <FormControl ref={ref} fullWidth={fullWidth} error={error} sx={sx} required={others.required}>
        {floatingLabel && label && <InputLabel id={labelId}>{label}</InputLabel>}
        {!floatingLabel && label && (
          <FormLabel id={labelId} htmlFor={selectId}>
            {label}
          </FormLabel>
        )}
        <MuiSelect
          id={selectId}
          labelId={label ? labelId : undefined}
          label={floatingLabel ? label : undefined}
          displayEmpty={!!placeholder}
          aria-describedby={helperText ? helperTextId : undefined}
          renderValue={
            placeholder
              ? (selected: unknown): ReactNode => {
                  if (selected === undefined || selected === '' || (Array.isArray(selected) && selected.length === 0)) {
                    return <span style={{ color: 'rgba(0, 0, 0, 0.6)' }}>{placeholder}</span>
                  }
                  return selected as ReactNode
                }
              : undefined
          }
          {...others}
        >
          {placeholder && (
            <MenuItem value='' disabled>
              {placeholder}
            </MenuItem>
          )}
          {children ||
            options?.map((option) => (
              <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </MenuItem>
            ))}
        </MuiSelect>
        {helperText && <FormHelperText id={helperTextId}>{helperText}</FormHelperText>}
      </FormControl>
    )
  }
)

Select.displayName = 'Select'

export default Select
