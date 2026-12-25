import { useState } from 'react'
import { Typography } from '@mui/material'
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  LinearProgress,
  Skeleton,
  Snackbar,
  Stack,
  useToast,
} from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

export const AlertDemo = () => {
  const [open, setOpen] = useState(true)

  const handleClose = () => setOpen(false)
  const handleReset = () => setOpen(true)

  return (
    <ComponentPreview title='Alert'>
      <Stack spacing={2}>
        {open ? (
          <Alert title='Workspace updated' severity='success' closable onClose={handleClose}>
            Component documentation is ready to review.
          </Alert>
        ) : (
          <Button variant='outlined' onClick={handleReset}>
            Show alert
          </Button>
        )}
        <Alert severity='warning' variant='outlined'>
          Peer dependencies must be installed by the consuming app.
        </Alert>
      </Stack>
    </ComponentPreview>
  )
}

export const DialogDemo = () => {
  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <ComponentPreview title='Dialog'>
      <Button variant='contained' onClick={handleOpen}>
        Delete project
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        title='Delete project'
        description='This action cannot be undone.'
        enabledBackdropClick
        actions={[
          { label: 'Cancel', onClick: handleClose },
          { label: 'Delete', onClick: handleClose, color: 'error', variant: 'contained' },
        ]}
      />
    </ComponentPreview>
  )
}

export const SnackbarDemo = () => {
  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  return (
    <ComponentPreview title='Snackbar'>
      <Button variant='contained' onClick={handleOpen}>
        Show snackbar
      </Button>
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose} severity='info' closable>
        Draft saved
      </Snackbar>
    </ComponentPreview>
  )
}

export const ToastDemo = () => {
  const { addToast } = useToast()

  const handleSuccess = () => addToast({ message: 'Changes published', type: 'success' })
  const handleError = () => addToast({ message: 'Could not publish changes', type: 'error' })

  return (
    <ComponentPreview title='Toast'>
      <Stack direction='row' spacing={1}>
        <Button variant='contained' onClick={handleSuccess}>
          Success toast
        </Button>
        <Button variant='outlined' color='error' onClick={handleError}>
          Error toast
        </Button>
      </Stack>
    </ComponentPreview>
  )
}

export const ProgressDemo = () => {
  const [value, setValue] = useState(35)

  const handleAdvance = () => setValue((current) => (current >= 100 ? 0 : current + 15))

  return (
    <ComponentPreview title='Progress'>
      <Stack spacing={2}>
        <LinearProgress label='Upload' value={value} showValue />
        <Stack direction='row' spacing={2} alignItems='center'>
          <CircularProgress value={value} showValue />
          <CircularProgress />
          <Button variant='outlined' onClick={handleAdvance}>
            Advance
          </Button>
        </Stack>
      </Stack>
    </ComponentPreview>
  )
}

export const SkeletonDemo = () => {
  return (
    <ComponentPreview title='Skeleton'>
      <Stack spacing={1}>
        <Stack direction='row' spacing={1} alignItems='center'>
          <Skeleton circular height={40} />
          <Skeleton width={160} />
        </Stack>
        <Skeleton lines={3} />
        <Typography variant='caption' color='text.secondary'>
          Use skeletons while content is loading.
        </Typography>
      </Stack>
    </ComponentPreview>
  )
}
