import { useState } from 'react'
import { Typography } from '@mui/material'
import { Avatar, AvatarGroup, Badge, Button, Chip, Stack } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

export const AvatarDemo = () => {
  return (
    <ComponentPreview title='Avatar'>
      <Stack spacing={2}>
        <Stack direction='row' spacing={1} alignItems='center'>
          <Avatar size='small'>AL</Avatar>
          <Avatar>GH</Avatar>
          <Avatar size='large'>KJ</Avatar>
        </Stack>
        <AvatarGroup max={3}>
          <Avatar>AL</Avatar>
          <Avatar>AT</Avatar>
          <Avatar>GH</Avatar>
          <Avatar>KJ</Avatar>
        </AvatarGroup>
      </Stack>
    </ComponentPreview>
  )
}

export const BadgeDemo = () => {
  const [count, setCount] = useState(3)

  const handleClick = () => setCount((current) => current + 1)

  return (
    <ComponentPreview title='Badge'>
      <Stack direction='row' spacing={3} alignItems='center'>
        <Badge badgeContent={count} color='primary'>
          <Button variant='outlined' onClick={handleClick}>
            Inbox
          </Button>
        </Badge>
        <Badge dot color='error'>
          <Typography variant='body2'>Online</Typography>
        </Badge>
      </Stack>
    </ComponentPreview>
  )
}

export const ChipDemo = () => {
  const [selected, setSelected] = useState('docs')
  const [tags, setTags] = useState(['React', 'MUI', 'Nextra'])

  const handleDelete = (tag: string) => {
    setTags((current) => current.filter((item) => item !== tag))
  }

  return (
    <ComponentPreview title='Chip'>
      <Stack spacing={2}>
        <Stack direction='row' spacing={1}>
          {['docs', 'hooks', 'components'].map((value) => (
            <Chip
              key={value}
              label={value}
              selected={selected === value}
              onClick={() => setSelected(value)}
            />
          ))}
        </Stack>
        <Stack direction='row' spacing={1}>
          {tags.map((tag) => (
            <Chip key={tag} label={tag} onDelete={() => handleDelete(tag)} />
          ))}
        </Stack>
      </Stack>
    </ComponentPreview>
  )
}
