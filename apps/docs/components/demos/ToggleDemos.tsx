import { useState } from 'react'
import { Typography } from '@mui/material'
import { Stack, ToggleButtonGroup, ToggleButtons } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'
import { GridIcon, ListIcon, TableIcon } from './icons'

export const ToggleButtonsDemo = () => {
  const [view, setView] = useState('grid')

  return (
    <ComponentPreview title='Exclusive icon toggles'>
      <Stack spacing={1}>
        <ToggleButtons
          value={view}
          onChange={setView}
          actions={[
            { label: 'Grid view', value: 'grid', icon: GridIcon },
            { label: 'List view', value: 'list', icon: ListIcon },
            { label: 'Table view', value: 'table', icon: TableIcon },
          ]}
        />
        <Typography variant='body2'>Current view: {view}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const ToggleButtonGroupDemo = () => {
  const [plan, setPlan] = useState<string | number | boolean>('starter')

  const handleChange = (_event: unknown, value: string | number | boolean | null) => {
    if (value === null) return
    setPlan(value)
  }

  return (
    <ComponentPreview title='Labeled options'>
      <Stack spacing={2}>
        <ToggleButtonGroup
          exclusive
          value={plan}
          onChange={handleChange}
          options={[
            { value: 'starter', label: 'Starter', helperText: 'For personal projects' },
            { value: 'team', label: 'Team', helperText: 'Shared workspace' },
            { value: 'enterprise', label: 'Enterprise', helperText: 'Custom limits', disabled: true },
          ]}
        />
        <Typography variant='body2'>Selected plan: {String(plan)}</Typography>
      </Stack>
    </ComponentPreview>
  )
}
