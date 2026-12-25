import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { Typography } from '@mui/material'
import { Checkbox, Radio, RadioGroup, Slider, Stack, Switch } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

export const CheckboxDemo = () => {
  const [checked, setChecked] = useState(true)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked)
  }

  return (
    <ComponentPreview title='Checkbox'>
      <Stack spacing={1}>
        <Checkbox label='Email me product updates' checked={checked} onChange={handleChange} />
        <Checkbox label='Indeterminate example' indeterminate />
        <Checkbox label='Required field' error helperText='You must accept the terms' />
      </Stack>
    </ComponentPreview>
  )
}

export const RadioDemo = () => {
  const [value, setValue] = useState('weekly')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
  }

  return (
    <ComponentPreview title='Radio group'>
      <Stack spacing={2}>
        <RadioGroup
          label='Digest frequency'
          name='digest'
          value={value}
          onChange={handleChange}
          row
          options={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
            { value: 'monthly', label: 'Monthly' },
          ]}
        />
        <Radio label='Standalone radio' defaultChecked />
        <Typography variant='body2'>Selected: {value}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const SwitchDemo = () => {
  const [enabled, setEnabled] = useState(true)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEnabled(event.target.checked)
  }

  return (
    <ComponentPreview title='Switch'>
      <Switch
        label={enabled ? 'Notifications on' : 'Notifications off'}
        checked={enabled}
        onChange={handleChange}
        helperText='Applies to this browser only'
      />
    </ComponentPreview>
  )
}

export const SliderDemo = () => {
  const [volume, setVolume] = useState(40)
  const [range, setRange] = useState<number[]>([20, 70])

  const handleVolumeChange = (_event: Event, value: number | number[]) => {
    if (typeof value === 'number') setVolume(value)
  }

  const handleRangeChange = (_event: Event, value: number | number[]) => {
    if (Array.isArray(value)) setRange(value)
  }

  return (
    <ComponentPreview title='Slider'>
      <Stack spacing={3}>
        <Slider label='Volume' value={volume} onChange={handleVolumeChange} showValue />
        <Slider
          label='Price range'
          value={range}
          onChange={handleRangeChange}
          showValue
          formatValue={(value) => (Array.isArray(value) ? `$${value[0]} – $${value[1]}` : `$${value}`)}
        />
      </Stack>
    </ComponentPreview>
  )
}
