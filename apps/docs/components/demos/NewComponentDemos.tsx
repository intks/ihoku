import { useState } from 'react'
import { Typography } from '@mui/material'
import {
  Breadcrumbs,
  Button,
  Drawer,
  EmptyState,
  Pagination,
  Stack,
} from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

export const DrawerDemo = () => {
  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <ComponentPreview title='Drawer'>
      <Button variant='contained' onClick={handleOpen}>
        Open filters
      </Button>
      <Drawer
        open={open}
        onClose={handleClose}
        title='Filters'
        description='Narrow the current result set.'
        actions={[
          { label: 'Reset', onClick: handleClose, variant: 'outlined', color: 'inherit' },
          { label: 'Apply', onClick: handleClose, variant: 'contained' },
        ]}
      >
        <Typography variant='body2'>Choose a status, owner, or date range.</Typography>
      </Drawer>
    </ComponentPreview>
  )
}

export const BreadcrumbsDemo = () => {
  const [current, setCurrent] = useState<'Home' | 'Library' | 'Data'>('Data')

  const handleHomeClick = () => setCurrent('Home')
  const handleLibraryClick = () => setCurrent('Library')
  const handleResetTrail = () => setCurrent('Data')

  const items =
    current === 'Home'
      ? [{ label: 'Home' }]
      : current === 'Library'
        ? [{ label: 'Home', onClick: handleHomeClick }, { label: 'Library' }]
        : [
            { label: 'Home', onClick: handleHomeClick },
            { label: 'Library', onClick: handleLibraryClick },
            { label: 'Data' },
          ]

  return (
    <ComponentPreview title='Breadcrumbs'>
      <Stack spacing={1}>
        <Breadcrumbs items={items} />
        <Typography variant='body2'>Current page: {current}</Typography>
        {current !== 'Data' ? (
          <Button variant='outlined' size='small' onClick={handleResetTrail}>
            Reset trail
          </Button>
        ) : null}
      </Stack>
    </ComponentPreview>
  )
}

export const PaginationDemo = () => {
  const [page, setPage] = useState(2)

  const handleChange = (_event: unknown, nextPage: number) => {
    setPage(nextPage)
  }

  return (
    <ComponentPreview title='Pagination'>
      <Stack spacing={2}>
        <Pagination count={8} page={page} onChange={handleChange} showFirstButton showLastButton />
        <Pagination count={8} page={page} onChange={handleChange} variant='soft' color='success' />
        <Typography variant='body2'>Page {page} of 8</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const EmptyStateDemo = () => {
  const [status, setStatus] = useState<'empty' | 'created' | 'imported'>('empty')

  const handleCreate = () => setStatus('created')
  const handleImport = () => setStatus('imported')
  const handleReset = () => setStatus('empty')

  return (
    <ComponentPreview title='EmptyState'>
      {status === 'empty' ? (
        <EmptyState
          title='No projects yet'
          description='Create a project to start collecting components and docs.'
          action={
            <Button variant='contained' onClick={handleCreate}>
              Create project
            </Button>
          }
          secondaryAction={
            <Button variant='outlined' onClick={handleImport}>
              Import
            </Button>
          }
        />
      ) : (
        <Stack spacing={1} alignItems='flex-start'>
          <Typography variant='body2'>{status === 'created' ? 'Project created.' : 'Project imported.'}</Typography>
          <Button variant='outlined' onClick={handleReset}>
            Reset empty state
          </Button>
        </Stack>
      )}
    </ComponentPreview>
  )
}
