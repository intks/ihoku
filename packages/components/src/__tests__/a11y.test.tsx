import type { ReactElement } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useForm } from 'react-hook-form'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import Alert from '../Alert'
import Avatar from '../Avatar'
import Breadcrumbs from '../Breadcrumbs'
import Button from '../Button'
import Card from '../Card'
import Checkbox from '../Checkbox'
import Chip from '../Chip'
import ComboBox, { type Option } from '../ComboBox'
import Dialog from '../Dialog'
import Drawer from '../Drawer'
import EmptyState from '../EmptyState'
import IconButton from '../IconButton'
import Pagination from '../Pagination'
import { RadioGroupComponent as RadioGroup } from '../Radio'
import RHFTextField from '../RHFTextField'
import Select from '../Select'
import Slider from '../Slider'
import Switch from '../Switch'
import TabPanel from '../TabPanel'
import Tabs from '../Tabs'
import TextField from '../TextField'
import Tooltip from '../Tooltip'
import { renderWithTheme } from '../test/render'

const comboBoxOptions: Option[] = [
  { label: 'Alpha', value: 'alpha' },
  { label: 'Beta', value: 'beta' },
]

const expectNoA11yViolations = async (container: Element) => {
  expect(await axe(container)).toHaveNoViolations()
}

const renderAndCheck = async (ui: ReactElement) => {
  const { container } = renderWithTheme(ui)
  await expectNoA11yViolations(container)
  return container
}

const RHFTextFieldForm = () => {
  const { control } = useForm<{ email: string }>({
    defaultValues: { email: '' },
  })

  return (
    <form>
      <RHFTextField control={control} name='email' label='Email' />
    </form>
  )
}

describe('component accessibility', () => {
  it('Button has no axe violations', async () => {
    await renderAndCheck(<Button>Save</Button>)
  })

  it('IconButton has no axe violations', async () => {
    await renderAndCheck(
      <IconButton aria-label='Close panel'>
        <span aria-hidden='true'>x</span>
      </IconButton>
    )
  })

  it('TextField has no axe violations', async () => {
    await renderAndCheck(<TextField label='Email' helperText='Work email' />)
  })

  it('Select has no axe violations', async () => {
    await renderAndCheck(
      <Select
        label='Fruit'
        value='apple'
        helperText='Pick one'
        options={[
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' },
        ]}
      />
    )
  })

  it('ComboBox has no axe violations', async () => {
    await renderAndCheck(
      <ComboBox id='people' label='People' options={comboBoxOptions} value={null} helperText='Choose a person' />
    )
  })

  it('ComboBox listbox has no axe violations when open', async () => {
    const user = userEvent.setup()
    const { container } = renderWithTheme(
      <main>
        <ComboBox id='people-open' label='People' options={comboBoxOptions} value={[]} multiple />
      </main>
    )

    await user.click(screen.getByRole('combobox', { name: 'People' }))
    const listbox = screen.getByRole('listbox')
    expect(listbox).toBeInTheDocument()
    await expectNoA11yViolations(container)
    await expectNoA11yViolations(listbox)
  })

  it('Checkbox has no axe violations', async () => {
    await renderAndCheck(<Checkbox label='Accept terms' helperText='Required' />)
  })

  it('RadioGroup has no axe violations', async () => {
    await renderAndCheck(
      <RadioGroup
        name='plan'
        label='Plan'
        helperText='Choose one'
        defaultValue='free'
        options={[
          { value: 'free', label: 'Free' },
          { value: 'pro', label: 'Pro' },
        ]}
      />
    )
  })

  it('Switch has no axe violations', async () => {
    await renderAndCheck(<Switch label='Notifications' helperText='Email alerts' />)
  })

  it('Slider has no axe violations', async () => {
    await renderAndCheck(
      <Slider label='Volume' helperText='Adjust output' value={40} onChange={() => undefined} />
    )
  })

  it('Alert has no axe violations', async () => {
    await renderAndCheck(
      <Alert severity='success' title='Saved'>
        Changes were stored.
      </Alert>
    )
  })

  it('Dialog has no axe violations', async () => {
    renderWithTheme(
      <Dialog
        open
        title='Delete item'
        description='This cannot be undone.'
        onClose={() => undefined}
        actions={[{ label: 'Confirm' }]}
      >
        Body
      </Dialog>
    )

    expect(screen.getByRole('dialog', { name: 'Delete item' })).toBeInTheDocument()
    await expectNoA11yViolations(document.body)
  })

  it('Drawer has no axe violations', async () => {
    renderWithTheme(
      <Drawer open title='Filters' description='Narrow the current result set.' onClose={() => undefined}>
        Body
      </Drawer>
    )

    expect(screen.getByRole('dialog', { name: 'Filters' })).toBeInTheDocument()
    await expectNoA11yViolations(document.body)
  })

  it('Tabs has no axe violations', async () => {
    await renderAndCheck(
      <Tabs
        name='settings'
        options={[
          { value: 'profile', label: 'Profile' },
          { value: 'account', label: 'Account' },
        ]}
      >
        <TabPanel value='profile'>Profile panel</TabPanel>
        <TabPanel value='account'>Account panel</TabPanel>
      </Tabs>
    )
  })

  it('Breadcrumbs has no axe violations', async () => {
    await renderAndCheck(
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Library', href: '/library' },
          { label: 'Data' },
        ]}
      />
    )
  })

  it('Pagination has no axe violations', async () => {
    await renderAndCheck(<Pagination count={5} page={2} />)
  })

  it('EmptyState has no axe violations', async () => {
    await renderAndCheck(
      <EmptyState
        title='No projects'
        description='Create a project to get started.'
        action={<Button variant='contained'>Create</Button>}
      />
    )
  })

  it('Tooltip has no axe violations', async () => {
    renderWithTheme(
      <Tooltip title='More details' open>
        <button type='button'>Hover me</button>
      </Tooltip>
    )

    const tooltip = await screen.findByRole('tooltip')
    expect(tooltip).toBeInTheDocument()
    await expectNoA11yViolations(screen.getByRole('button', { name: 'More details' }))
    await expectNoA11yViolations(tooltip)
  })

  it('Card has no axe violations', async () => {
    await renderAndCheck(
      <Card title='Inbox' subtitle='3 unread' image='/cover.png' imageAlt='Cover' actions={<Button>Open</Button>}>
        Card body
      </Card>
    )
  })

  it('Chip has no axe violations', async () => {
    await renderAndCheck(<Chip label='Filter' />)
  })

  it('Avatar has no axe violations', async () => {
    await renderAndCheck(<Avatar alt='User photo'>AL</Avatar>)
  })

  it('RHFTextField has no axe violations', async () => {
    await renderAndCheck(<RHFTextFieldForm />)
  })
})
