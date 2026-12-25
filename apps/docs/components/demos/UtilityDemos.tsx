import { useState } from 'react'
import { Typography } from '@mui/material'
import {
  Accordion,
  AccordionPanel,
  Button,
  ConfirmDialog,
  Stack,
  Stepper,
  Table,
  useConfirm,
} from '@intks/ihoku-components'
import type { TableColumn } from '@intks/ihoku-components'

import ComponentPreview from '../ComponentPreview'

interface ProjectRow {
  id: string
  name: string
  owner: string
  status: string
}

const projectColumns: TableColumn<ProjectRow>[] = [
  { id: 'name', label: 'Project' },
  { id: 'owner', label: 'Owner' },
  {
    id: 'status',
    label: 'Status',
    render: (row) => row.status,
  },
]

const projectRows: ProjectRow[] = [
  { id: '1', name: 'Docs site', owner: 'Ada', status: 'Active' },
  { id: '2', name: 'Component library', owner: 'Grace', status: 'Review' },
  { id: '3', name: 'Hooks', owner: 'Alan', status: 'Draft' },
]

export const TableDemo = () => {
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [rows, setRows] = useState(projectRows)

  const handleToggleLoading = () => setLoading((current) => !current)
  const handleClear = () => setRows([])
  const handleReset = () => {
    setRows(projectRows)
    setSelected(null)
    setLoading(false)
  }
  const handleRowClick = (row: ProjectRow) => setSelected(row.name)

  return (
    <ComponentPreview title='Table'>
      <Stack spacing={2}>
        <Stack direction='row' spacing={1} flexWrap='wrap'>
          <Button size='small' variant='outlined' onClick={handleToggleLoading}>
            {loading ? 'Show rows' : 'Show loading'}
          </Button>
          <Button size='small' variant='outlined' onClick={handleClear}>
            Clear rows
          </Button>
          <Button size='small' variant='outlined' onClick={handleReset}>
            Reset
          </Button>
        </Stack>
        <Table
          aria-label='Projects'
          columns={projectColumns}
          rows={rows}
          loading={loading}
          getRowId={(row) => row.id}
          onRowClick={handleRowClick}
          emptyState={{ title: 'No projects', description: 'Create a project to populate this table.' }}
        />
        <Typography variant='body2'>{selected ? `Selected: ${selected}` : 'Select a row.'}</Typography>
      </Stack>
    </ComponentPreview>
  )
}

export const AccordionDemo = () => {
  const [expanded, setExpanded] = useState<string | false>('theme')

  const handleChange = (next: string | string[] | false) => {
    setExpanded(next === false || Array.isArray(next) ? false : next)
  }

  return (
    <ComponentPreview title='Accordion'>
      <Stack spacing={3}>
        <Accordion
          expanded={expanded}
          onChange={handleChange}
          items={[
            { id: 'theme', title: 'Theme', content: 'WebUiProvider applies the ihoku palette and typography.' },
            { id: 'forms', title: 'Forms', content: 'TextField, Select, and ComboBox share the same density.' },
            { id: 'overlays', title: 'Overlays', content: 'Dialog and Drawer lock body scroll while open.' },
          ]}
        />
        <Accordion>
          <AccordionPanel title='Composable panel' defaultExpanded>
            Pass `AccordionPanel` children when you need custom layout around each section.
          </AccordionPanel>
          <AccordionPanel title='Another panel'>Each panel manages its own uncontrolled expanded state.</AccordionPanel>
        </Accordion>
      </Stack>
    </ComponentPreview>
  )
}

export const StepperDemo = () => {
  const [activeStep, setActiveStep] = useState(1)
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal')

  const handleNext = () => setActiveStep((current) => Math.min(current + 1, 2))
  const handleBack = () => setActiveStep((current) => Math.max(current - 1, 0))
  const handleToggleOrientation = () =>
    setOrientation((current) => (current === 'horizontal' ? 'vertical' : 'horizontal'))
  const handleStepClick = (index: number) => setActiveStep(index)

  return (
    <ComponentPreview title='Stepper'>
      <Stack spacing={2}>
        <Stepper
          activeStep={activeStep}
          orientation={orientation}
          alternativeLabel={orientation === 'horizontal'}
          onStepClick={handleStepClick}
          steps={[
            { label: 'Account', description: 'Create your login.' },
            { label: 'Profile', description: 'Add a display name.', optional: 'Optional' },
            { label: 'Review', description: 'Confirm and finish.' },
          ]}
        />
        <Stack direction='row' spacing={1}>
          <Button size='small' variant='outlined' onClick={handleBack} disabled={activeStep === 0}>
            Back
          </Button>
          <Button size='small' variant='contained' onClick={handleNext} disabled={activeStep === 2}>
            Next
          </Button>
          <Button size='small' onClick={handleToggleOrientation}>
            {orientation === 'horizontal' ? 'Vertical' : 'Horizontal'}
          </Button>
        </Stack>
      </Stack>
    </ComponentPreview>
  )
}

export const ConfirmDialogDemo = () => {
  const confirm = useConfirm()
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState('No confirmation yet.')

  const handleOpen = () => setOpen(true)
  const handleCancel = () => {
    setOpen(false)
    setResult('Declarative dialog cancelled.')
  }
  const handleConfirm = () => {
    setOpen(false)
    setResult('Declarative dialog confirmed.')
  }
  const handleAsk = async () => {
    const accepted = await confirm({
      title: 'Delete project',
      description: 'This action cannot be undone.',
      confirmText: 'Delete',
      severity: 'danger',
    })
    setResult(accepted ? 'Hook confirm accepted.' : 'Hook confirm cancelled.')
  }

  return (
    <ComponentPreview title='ConfirmDialog'>
      <Stack spacing={2} alignItems='flex-start'>
        <Stack direction='row' spacing={1}>
          <Button variant='contained' color='error' onClick={handleOpen}>
            Open ConfirmDialog
          </Button>
          <Button variant='outlined' onClick={handleAsk}>
            useConfirm()
          </Button>
        </Stack>
        <Typography variant='body2'>{result}</Typography>
        <ConfirmDialog
          open={open}
          title='Delete project'
          description='This action cannot be undone.'
          confirmText='Delete'
          severity='danger'
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      </Stack>
    </ComponentPreview>
  )
}
