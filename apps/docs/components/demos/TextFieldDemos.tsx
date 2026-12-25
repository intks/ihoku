import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { SvgIcon } from '@mui/material'
import { InputAdornment, Stack, TextField } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'
import { SearchIcon } from './icons'

export const TextFieldDemo = () => {
  const [name, setName] = useState('Ada')
  const [bio, setBio] = useState('Frontend engineer')

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value)
  }

  const handleBioChange = (event: ChangeEvent<HTMLInputElement>) => {
    setBio(event.target.value)
  }

  return (
    <ComponentPreview title='Text fields'>
      <Stack spacing={2}>
        <TextField label='Name' value={name} onChange={handleNameChange} />
        <TextField
          label='Password'
          type='password'
          defaultValue='secret'
          helperText='Use the eye icon to toggle visibility'
        />
        <TextField
          label='Bio'
          value={bio}
          onChange={handleBioChange}
          multiline
          minRows={3}
          maxLength={80}
        />
        <TextField label='Email' error helperText='Enter a valid email address' defaultValue='not-an-email' />
      </Stack>
    </ComponentPreview>
  )
}

export const InputAdornmentDemo = () => {
  return (
    <ComponentPreview title='Start and end adornments'>
      <Stack spacing={2}>
        <TextField
          label='Search'
          placeholder='Find a component'
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <SvgIcon component={SearchIcon} />
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label='Amount'
          defaultValue='24'
          InputProps={{
            endAdornment: <InputAdornment position='end'>USD</InputAdornment>,
          }}
        />
      </Stack>
    </ComponentPreview>
  )
}
