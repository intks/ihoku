import { createRef } from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import Card from './Card'
import { renderWithTheme } from './test/render'

describe('Card', () => {
  it('renders title, subtitle, image, content, and actions', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    renderWithTheme(
      <Card
        title="Inbox"
        subtitle="3 unread"
        image="/cover.png"
        imageAlt="Cover"
        actions={<button type="button">Open</button>}
        onClick={handleClick}
      >
        Card body
      </Card>,
    )

    expect(screen.getByText('Inbox')).toBeInTheDocument()
    expect(screen.getByText('3 unread')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Cover' })).toHaveAttribute('src', '/cover.png')
    expect(screen.getByText('Card body')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Open' })).toBeInTheDocument()

    await user.click(screen.getByText('Card body'))
    expect(handleClick).toHaveBeenCalled()
  })

  it('prefers custom content over children and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(
      <Card ref={ref} content={<span>Custom content</span>}>
        Ignored child
      </Card>,
    )

    expect(screen.getByText('Custom content')).toBeInTheDocument()
    expect(screen.queryByText('Ignored child')).not.toBeInTheDocument()
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
