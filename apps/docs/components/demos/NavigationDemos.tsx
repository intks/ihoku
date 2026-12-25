import { useState } from 'react'
import type { MouseEvent } from 'react'
import { Box, Typography } from '@mui/material'
import {
  ActionPopover,
  Button,
  Menu,
  Popover,
  Stack,
  TabPanel,
  Tabs,
  Tooltip,
} from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'
import { CopyIcon, DeleteIcon, EditIcon } from './icons'

export const TabsDemo = () => {
  return (
    <ComponentPreview title='Tabs'>
      <Tabs
        name='docs-tabs'
        defaultTab='overview'
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'api', label: 'API' },
          { value: 'examples', label: 'Examples' },
        ]}
      >
        <TabPanel value='overview' sx={{ pt: 2 }}>
          <Typography variant='body2'>Tabs keep related views in one place.</Typography>
        </TabPanel>
        <TabPanel value='api' sx={{ pt: 2 }}>
          <Typography variant='body2'>See the props table below for the Tabs API.</Typography>
        </TabPanel>
        <TabPanel value='examples' sx={{ pt: 2 }}>
          <Typography variant='body2'>Switch tabs to change the visible panel.</Typography>
        </TabPanel>
      </Tabs>
    </ComponentPreview>
  )
}

export const MenuDemo = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [lastAction, setLastAction] = useState('None')

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <ComponentPreview title='Menu'>
      <Stack spacing={1}>
        <Button variant='outlined' onClick={handleOpen}>
          Open menu
        </Button>
        <Menu
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={handleClose}
          items={[
            { label: 'Edit', onClick: () => setLastAction('Edit') },
            { label: 'Duplicate', onClick: () => setLastAction('Duplicate') },
            { label: 'Delete', divider: true, onClick: () => setLastAction('Delete') },
          ]}
        />
        <Typography variant='body2'>Last action: {lastAction}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const PopoverDemo = () => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => setAnchorEl(event.currentTarget)
  const handleClose = () => setAnchorEl(null)

  return (
    <ComponentPreview title='Popover'>
      <Button variant='outlined' onClick={handleOpen}>
        Show details
      </Button>
      <Popover open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={handleClose} placement='bottom-left'>
        <Box sx={{ p: 1 }}>
          <Typography variant='subtitle2'>Keyboard shortcut</Typography>
          <Typography variant='body2'>Press ⌘K to open search.</Typography>
        </Box>
      </Popover>
    </ComponentPreview>
  )
}

export const ActionPopoverDemo = () => {
  const [lastAction, setLastAction] = useState('None')

  return (
    <ComponentPreview title='Action popover'>
      <Stack direction='row' spacing={2} alignItems='center'>
        <ActionPopover
          actions={[
            { label: 'Edit', icon: EditIcon, onClick: () => setLastAction('Edit') },
            { label: 'Copy', icon: CopyIcon, onClick: () => setLastAction('Copy') },
            {
              label: 'Move to',
              subActions: [
                { label: 'Archive', onClick: () => setLastAction('Archive') },
                { label: 'Trash', onClick: () => setLastAction('Trash') },
              ],
            },
            { label: 'Delete', icon: DeleteIcon, divider: true, onClick: () => setLastAction('Delete') },
          ]}
        />
        <Typography variant='body2'>Last action: {lastAction}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const TooltipDemo = () => {
  return (
    <ComponentPreview title='Tooltip'>
      <Stack direction='row' spacing={2}>
        <Tooltip title='Create a new document' arrow>
          <Button variant='contained'>Hover me</Button>
        </Tooltip>
        <Tooltip title='This tooltip is disabled' disabled>
          <Button variant='outlined'>Disabled tooltip</Button>
        </Tooltip>
      </Stack>
    </ComponentPreview>
  )
}
