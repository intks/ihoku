import { Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import type { Control, FieldValues } from 'react-hook-form'
import { Button, RHFComboBox, RHFTextField, Stack } from '@intks/ihoku-components'
import type { ComboBoxOption } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

interface ProfileFormValues {
  displayName: string
  owner: ComboBoxOption | Record<string, never>
}

const OWNERS: ComboBoxOption[] = [
  { label: 'Ada Lovelace', value: 'ada' },
  { label: 'Grace Hopper', value: 'grace' },
]

export const RHFTextFieldDemo = () => {
  const { control, handleSubmit, watch } = useForm<ProfileFormValues>({
    defaultValues: { displayName: '', owner: {} },
  })
  const formControl = control as unknown as Control<FieldValues>

  const onSubmit = (values: ProfileFormValues) => {
    window.alert(`Saved ${values.displayName}`)
  }

  return (
    <ComponentPreview title='React Hook Form text field'>
      <Stack spacing={2}>
        <RHFTextField control={formControl} name='displayName' label='Display name' helperText='Bound to React Hook Form' />
        <Button variant='contained' onClick={handleSubmit(onSubmit)}>
          Save
        </Button>
        <Typography variant='body2'>Current value: {watch('displayName') || '(empty)'}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const RHFComboBoxDemo = () => {
  const { control, handleSubmit, watch } = useForm<ProfileFormValues>({
    defaultValues: { displayName: 'Ada', owner: OWNERS[0] },
  })
  const formControl = control as unknown as Control<FieldValues>

  const owner = watch('owner')
  const ownerLabel = owner && 'label' in owner ? owner.label : '(none)'

  const onSubmit = (values: ProfileFormValues) => {
    const selected = values.owner && 'label' in values.owner ? values.owner.label : 'none'
    window.alert(`Owner: ${selected}`)
  }

  return (
    <ComponentPreview title='React Hook Form combo box'>
      <Stack spacing={2}>
        <RHFComboBox control={formControl} name='owner' label='Owner' options={OWNERS} />
        <Button variant='contained' onClick={handleSubmit(onSubmit)}>
          Save owner
        </Button>
        <Typography variant='body2'>Selected owner: {ownerLabel}</Typography>
      </Stack>
    </ComponentPreview>
  )
}
