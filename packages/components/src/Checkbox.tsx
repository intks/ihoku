import type { ReactNode } from 'react'
import { forwardRef } from 'react'

import type { CheckboxProps as MuiCheckboxProps } from '@mui/material'
import { Checkbox as MuiCheckbox, FormControlLabel, FormHelperText, FormControl } from '@mui/material'

type CheckboxBaseProps = Pick<
  MuiCheckboxProps,
  | 'checked'
  | 'defaultChecked'
  | 'disabled'
  | 'indeterminate'
  | 'size'
  | 'color'
  | 'sx'
  | 'onChange'
  | 'name'
  | 'value'
  | 'id'
  | 'required'
  | 'onBlur'
  | 'onFocus'
  | 'inputProps'
>

export interface CheckboxProps extends CheckboxBaseProps {
  /**
   * Checkbox label
   */
  label?: ReactNode
  /**
   * Helper text displayed below the checkbox
   */
  helperText?: string
  /**
   * Label position
   */
  labelPlacement?: 'end' | 'start' | 'top' | 'bottom'
  /**
   * Whether to show error state
   */
  error?: boolean
}

const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ label, helperText, labelPlacement = 'end', error, sx, inputProps, ...others }, ref) => {
    const checkbox = (
      <MuiCheckbox
        ref={ref}
        sx={sx}
        inputProps={{
          ...inputProps,
          'aria-invalid': error ? true : inputProps?.['aria-invalid'],
        }}
        {...others}
      />
    )

    if (label || helperText) {
      return (
        <FormControl error={error}>
          <FormControlLabel control={checkbox} label={label} labelPlacement={labelPlacement} />
          {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
      )
    }

    return checkbox
  }
)

Checkbox.displayName = 'Checkbox'

export default Checkbox
