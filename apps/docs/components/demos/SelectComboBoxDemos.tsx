import { useState } from 'react'
import type { SelectChangeEvent } from '@mui/material'
import { Typography } from '@mui/material'
import { ComboBox, Select, Stack } from '@intks/ihoku-components'
import type { ComboBoxOption } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

const ROLE_OPTIONS = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer', disabled: true },
]

const PEOPLE: ComboBoxOption[] = [
  { label: 'Ada Lovelace', value: 'ada', groupLabel: 'Engineering' },
  { label: 'Alan Turing', value: 'alan', groupLabel: 'Engineering' },
  { label: 'Grace Hopper', value: 'grace', groupLabel: 'Engineering' },
  { label: 'Katherine Johnson', value: 'katherine', groupLabel: 'Research' },
]

export const SelectDemo = () => {
  const [role, setRole] = useState('editor')

  const handleChange = (event: SelectChangeEvent<unknown>) => {
    setRole(String(event.target.value))
  }

  return (
    <ComponentPreview title='Select'>
      <Stack spacing={2}>
        <Select label='Role' value={role} onChange={handleChange} options={ROLE_OPTIONS} helperText='Viewer is disabled' />
        <Select
          label='Department'
          placeholder='Choose a department'
          floatingLabel={false}
          options={[
            { value: 'design', label: 'Design' },
            { value: 'docs', label: 'Docs' },
          ]}
        />
        <Typography variant='body2'>Selected role: {role}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const ComboBoxDemo = () => {
  const [person, setPerson] = useState<ComboBoxOption | ComboBoxOption[] | null>(PEOPLE[0])
  const [team, setTeam] = useState<ComboBoxOption | ComboBoxOption[] | null>([PEOPLE[1]])

  return (
    <ComponentPreview title='ComboBox'>
      <Stack spacing={2}>
        <ComboBox
          id='person-combobox'
          label='Owner'
          options={PEOPLE}
          value={person}
          onFieldChange={setPerson}
          inputPlaceholder='Search people'
        />
        <ComboBox
          id='team-combobox'
          label='Reviewers'
          multiple
          hasSelectAll
          options={PEOPLE}
          value={team}
          onFieldChange={setTeam}
          onAllOptionChange={setTeam}
        />
      </Stack>
    </ComponentPreview>
  )
}
