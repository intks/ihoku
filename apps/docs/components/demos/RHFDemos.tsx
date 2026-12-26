import { useState } from 'react'
import { Typography } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import type { Control, FieldValues } from 'react-hook-form'
import {
  Button,
  RHFCheckbox,
  RHFComboBox,
  RHFRadioGroup,
  RHFSelect,
  RHFSlider,
  RHFSwitch,
  RHFTextField,
  Stack,
} from '@intks/ihoku-components'
import type { ComboBoxOption } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

interface ProfileFormValues {
  displayName: string
  owner: ComboBoxOption | Record<string, never>
}

interface RoleFormValues {
  role: string
}

interface TermsFormValues {
  terms: boolean
}

interface AlertsFormValues {
  alerts: boolean
}

interface PlanFormValues {
  plan: string
}

interface VolumeFormValues {
  volume: number
}

interface SuiteFormValues {
  displayName: string
  owner: ComboBoxOption | Record<string, never>
  role: string
  plan: string
  terms: boolean
  alerts: boolean
  volume: number
}

const OWNERS: ComboBoxOption[] = [
  { label: 'Ada Lovelace', value: 'ada' },
  { label: 'Grace Hopper', value: 'grace' },
]

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
]

const PLAN_OPTIONS = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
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

export const RHFSelectDemo = () => {
  const methods = useForm<RoleFormValues>({
    defaultValues: { role: 'editor' },
  })
  const [submittedRole, setSubmittedRole] = useState('')

  const handleFormSubmit = (values: RoleFormValues) => {
    setSubmittedRole(values.role)
  }

  return (
    <ComponentPreview title='React Hook Form select'>
      <FormProvider {...methods}>
        <Stack spacing={2}>
          <RHFSelect
            name='role'
            label='Role'
            options={ROLE_OPTIONS}
            helperText='Uses FormProvider when control is omitted'
            rules={{ required: 'Role is required' }}
          />
          <Button variant='contained' onClick={methods.handleSubmit(handleFormSubmit)}>
            Save role
          </Button>
          <Typography variant='body2'>Current value: {methods.watch('role') || '(empty)'}</Typography>
          {submittedRole ? <Typography variant='body2'>Submitted role: {submittedRole}</Typography> : null}
        </Stack>
      </FormProvider>
    </ComponentPreview>
  )
}

export const RHFCheckboxDemo = () => {
  const { control, handleSubmit, watch } = useForm<TermsFormValues>({
    defaultValues: { terms: false },
  })
  const formControl = control as unknown as Control<FieldValues>
  const [submitted, setSubmitted] = useState('')

  const handleFormSubmit = (values: TermsFormValues) => {
    setSubmitted(values.terms ? 'accepted' : 'declined')
  }

  return (
    <ComponentPreview title='React Hook Form checkbox'>
      <Stack spacing={2}>
        <RHFCheckbox
          control={formControl}
          name='terms'
          label='Accept the terms'
          helperText='Required before continuing'
          rules={{ validate: (value) => value === true || 'You must accept the terms' }}
        />
        <Button variant='contained' onClick={handleSubmit(handleFormSubmit)}>
          Continue
        </Button>
        <Typography variant='body2'>Accepted: {String(watch('terms'))}</Typography>
        {submitted ? <Typography variant='body2'>Submitted: {submitted}</Typography> : null}
      </Stack>
    </ComponentPreview>
  )
}

export const RHFSwitchDemo = () => {
  const { control, watch } = useForm<AlertsFormValues>({
    defaultValues: { alerts: true },
  })
  const formControl = control as unknown as Control<FieldValues>

  return (
    <ComponentPreview title='React Hook Form switch'>
      <Stack spacing={2}>
        <RHFSwitch control={formControl} name='alerts' label='Email alerts' helperText='Applies to this browser only' />
        <Typography variant='body2'>Alerts: {watch('alerts') ? 'on' : 'off'}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const RHFRadioGroupDemo = () => {
  const { control, handleSubmit, watch } = useForm<PlanFormValues>({
    defaultValues: { plan: 'free' },
  })
  const formControl = control as unknown as Control<FieldValues>
  const [submittedPlan, setSubmittedPlan] = useState('')

  const handleFormSubmit = (values: PlanFormValues) => {
    setSubmittedPlan(values.plan)
  }

  return (
    <ComponentPreview title='React Hook Form radio group'>
      <Stack spacing={2}>
        <RHFRadioGroup
          control={formControl}
          name='plan'
          label='Plan'
          options={PLAN_OPTIONS}
          rules={{ required: 'Plan is required' }}
        />
        <Button variant='contained' onClick={handleSubmit(handleFormSubmit)}>
          Save plan
        </Button>
        <Typography variant='body2'>Selected plan: {watch('plan')}</Typography>
        {submittedPlan ? <Typography variant='body2'>Submitted plan: {submittedPlan}</Typography> : null}
      </Stack>
    </ComponentPreview>
  )
}

export const RHFSliderDemo = () => {
  const { control, watch } = useForm<VolumeFormValues>({
    defaultValues: { volume: 40 },
  })
  const formControl = control as unknown as Control<FieldValues>

  return (
    <ComponentPreview title='React Hook Form slider'>
      <Stack spacing={2}>
        <RHFSlider
          control={formControl}
          name='volume'
          label='Volume'
          showValue
          min={0}
          max={100}
          helperText='Drag to update the form value'
        />
        <Typography variant='body2'>Current volume: {watch('volume')}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const RHFFormDemo = () => {
  const methods = useForm<SuiteFormValues>({
    defaultValues: {
      displayName: '',
      owner: {},
      role: '',
      plan: 'free',
      terms: false,
      alerts: true,
      volume: 40,
    },
  })
  const formControl = methods.control as unknown as Control<FieldValues>
  const [submittedValues, setSubmittedValues] = useState<SuiteFormValues | null>(null)

  const handleFormSubmit = (values: SuiteFormValues) => {
    setSubmittedValues(values)
  }

  const ownerLabel =
    submittedValues?.owner && 'label' in submittedValues.owner ? submittedValues.owner.label : '(none)'

  return (
    <ComponentPreview title='Complete React Hook Form suite'>
      <FormProvider {...methods}>
        <Stack spacing={2}>
          <RHFTextField
            control={formControl}
            name='displayName'
            label='Display name'
            rules={{ required: 'Display name is required' }}
          />
          <RHFComboBox
            name='owner'
            label='Owner'
            options={OWNERS}
            rules={{ validate: (value) => (value && 'value' in value ? true : 'Owner is required') }}
          />
          <RHFSelect
            name='role'
            label='Role'
            options={ROLE_OPTIONS}
            rules={{ required: 'Role is required' }}
          />
          <RHFRadioGroup name='plan' label='Plan' options={PLAN_OPTIONS} rules={{ required: 'Plan is required' }} />
          <RHFCheckbox
            name='terms'
            label='Accept the terms'
            rules={{ validate: (value) => value === true || 'You must accept the terms' }}
          />
          <RHFSwitch name='alerts' label='Email alerts' />
          <RHFSlider name='volume' label='Volume' showValue min={0} max={100} />
          <Button variant='contained' onClick={methods.handleSubmit(handleFormSubmit)}>
            Submit form
          </Button>
          {submittedValues ? (
            <Typography variant='body2'>
              Saved {submittedValues.displayName} as {submittedValues.role} on the {submittedValues.plan} plan for{' '}
              {ownerLabel}. Alerts {submittedValues.alerts ? 'on' : 'off'}, volume {submittedValues.volume}.
            </Typography>
          ) : (
            <Typography variant='body2'>Submit to validate every field in the RHF suite.</Typography>
          )}
        </Stack>
      </FormProvider>
    </ComponentPreview>
  )
}
