import { Typography } from '@mui/material'
import { Button, Card, Divider, Paper, Stack } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

export const CardDemo = () => {
  return (
    <ComponentPreview title='Card'>
      <Card
        title='Release notes'
        subtitle='Version 0.0.1'
        sx={{ maxWidth: 360 }}
        actions={
          <>
            <Button size='small'>Share</Button>
            <Button size='small' variant='contained'>
              Open
            </Button>
          </>
        }
      >
        <Typography variant='body2'>Document component APIs with live examples and copy-paste snippets.</Typography>
      </Card>
    </ComponentPreview>
  )
}

export const PaperDemo = () => {
  return (
    <ComponentPreview title='Paper'>
      <Stack direction='row' spacing={2}>
        <Paper padding={2} sx={{ minWidth: 140 }}>
          Elevated
        </Paper>
        <Paper padding={2} bordered sx={{ minWidth: 140 }}>
          Bordered
        </Paper>
      </Stack>
    </ComponentPreview>
  )
}

export const DividerDemo = () => {
  return (
    <ComponentPreview title='Divider'>
      <Stack spacing={1}>
        <Typography variant='body2'>Section one</Typography>
        <Divider spacing={1} />
        <Typography variant='body2'>Section two</Typography>
        <Divider text='OR' spacing={1} />
        <Typography variant='body2'>Section three</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const StackDemo = () => {
  return (
    <ComponentPreview title='Stack'>
      <Stack direction='row' spacing={1}>
        <Paper padding={1.5}>One</Paper>
        <Paper padding={1.5}>Two</Paper>
        <Paper padding={1.5}>Three</Paper>
      </Stack>
    </ComponentPreview>
  )
}
