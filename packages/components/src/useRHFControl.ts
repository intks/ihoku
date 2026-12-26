import type { Control, FieldValues } from 'react-hook-form'
import { useFormContext } from 'react-hook-form'

const useRHFControl = <TFieldValues extends FieldValues = FieldValues>(
  control?: Control<TFieldValues>
): Control<TFieldValues> => {
  const formContext = useFormContext<TFieldValues>()
  const resolvedControl = control ?? formContext?.control

  if (!resolvedControl) {
    throw new Error('React Hook Form control is missing. Pass a `control` prop or wrap the field in FormProvider.')
  }

  return resolvedControl
}

export default useRHFControl
