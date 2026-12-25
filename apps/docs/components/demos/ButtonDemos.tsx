import { useState } from 'react'
import { SvgIcon } from '@mui/material'
import { Button, IconButton, Stack } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'
import { SearchIcon } from './icons'

export const ButtonVariantsDemo = () => {
  return (
    <ComponentPreview title='Variants'>
      <Stack direction='row' spacing={1} flexWrap='wrap'>
        <Button variant='contained'>Contained</Button>
        <Button variant='outlined'>Outlined</Button>
        <Button variant='text'>Text</Button>
        <Button variant='contained' color='secondary'>
          Secondary
        </Button>
        <Button variant='contained' disabled>
          Disabled
        </Button>
      </Stack>
    </ComponentPreview>
  )
}

export const ButtonLoadingDemo = () => {
  const [loading, setLoading] = useState(false)

  const handleClick = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <ComponentPreview title='Loading'>
      <Button variant='contained' loading={loading} onClick={handleClick}>
        Save changes
      </Button>
    </ComponentPreview>
  )
}

export const IconButtonDemo = () => {
  const [count, setCount] = useState(0)

  const handleClick = () => setCount((current) => current + 1)

  return (
    <ComponentPreview title='Icon button'>
      <Stack direction='row' spacing={1} alignItems='center'>
        <IconButton aria-label='Search' color='primary' onClick={handleClick}>
          <SvgIcon component={SearchIcon} />
        </IconButton>
        <span>Clicks: {count}</span>
      </Stack>
    </ComponentPreview>
  )
}
