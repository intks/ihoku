import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Breadcrumbs from './Breadcrumbs'
import { renderWithTheme } from './test/render'

describe('Breadcrumbs', () => {
  it('renders an items trail with breadcrumb semantics', () => {
    renderWithTheme(
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Library', href: '/library' },
          { label: 'Data' },
        ]}
      />
    )

    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByText('Data').closest('[aria-current]')).toHaveAttribute('aria-current', 'page')
  })

  it('calls onClick for interactive crumbs', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    renderWithTheme(
      <Breadcrumbs
        items={[
          { label: 'Home', onClick: handleClick },
          { label: 'Current' },
        ]}
      />
    )

    await user.click(screen.getByRole('button', { name: 'Home' }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('supports custom children and marks the last child as current', () => {
    renderWithTheme(
      <Breadcrumbs>
        <a href='/'>Home</a>
        <span>Current</span>
      </Breadcrumbs>
    )

    expect(screen.getByRole('navigation', { name: 'breadcrumb' })).toBeInTheDocument()
    expect(screen.getByText('Current')).toHaveAttribute('aria-current', 'page')
  })

  it('forwards the ref to the navigation element', () => {
    const ref = createRef<HTMLElement>()

    renderWithTheme(<Breadcrumbs ref={ref} items={[{ label: 'Home', href: '/' }, { label: 'Now' }]} />)

    expect(ref.current).toBeInstanceOf(HTMLElement)
    expect(ref.current).toHaveAttribute('aria-label', 'breadcrumb')
  })
})
