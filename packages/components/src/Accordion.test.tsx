import { createRef, useState } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Accordion, { AccordionPanel } from './Accordion'
import type { AccordionItem } from './Accordion'
import { renderWithTheme } from './test/render'

const items: AccordionItem[] = [
  { id: 'one', title: 'First', content: 'First content', defaultExpanded: true },
  { id: 'two', title: 'Second', content: 'Second content' },
  { id: 'three', title: 'Third', content: 'Third content', disabled: true },
]

describe('Accordion', () => {
  it('renders declarative items and expands the default item', () => {
    renderWithTheme(<Accordion items={items} />)

    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('First content')).toBeVisible()
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('toggles uncontrolled items and keeps a single panel open by default', async () => {
    const user = userEvent.setup()

    renderWithTheme(<Accordion items={items} />)

    await user.click(screen.getByRole('button', { name: 'Second' }))
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('supports multiple expanded items', async () => {
    const user = userEvent.setup()

    renderWithTheme(<Accordion items={items} multiple defaultExpanded={['one']} />)

    await user.click(screen.getByRole('button', { name: 'Second' }))
    expect(screen.getByRole('button', { name: 'First' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('respects controlled expanded state', async () => {
    const user = userEvent.setup()
    const handleChange = vi.fn()

    const ControlledAccordion = () => {
      const [expanded, setExpanded] = useState<string | false>('one')

      const handleExpandedChange = (next: string | string[] | false) => {
        handleChange(next)
        setExpanded(next === false || Array.isArray(next) ? false : next)
      }

      return <Accordion items={items} expanded={expanded} onChange={handleExpandedChange} />
    }

    renderWithTheme(<ControlledAccordion />)

    await user.click(screen.getByRole('button', { name: 'Second' }))
    expect(handleChange).toHaveBeenCalledWith('two')
    expect(screen.getByRole('button', { name: 'Second' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('does not expand a disabled item', () => {
    renderWithTheme(<Accordion items={items} />)

    const disabledSummary = screen.getByRole('button', { name: 'Third' })
    expect(disabledSummary).toBeDisabled()
    expect(disabledSummary).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders composable children panels', async () => {
    const user = userEvent.setup()

    renderWithTheme(
      <Accordion>
        <AccordionPanel title='Alpha'>Alpha body</AccordionPanel>
        <AccordionPanel title='Beta'>Beta body</AccordionPanel>
      </Accordion>
    )

    await user.click(screen.getByRole('button', { name: 'Beta' }))
    expect(screen.getByText('Beta body')).toBeVisible()
  })

  it('forwards the ref to the accordion group', () => {
    const ref = createRef<HTMLDivElement>()

    renderWithTheme(<Accordion ref={ref} items={items} />)

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
