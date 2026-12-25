import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Stack from './Stack'
import { renderWithTheme } from './test/render'

describe('Stack', () => {
  it('renders children in a column by default and can switch to a row', () => {
    const { rerender } = renderWithTheme(
      <Stack spacing={2}>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    )

    expect(screen.getByText('One')).toBeInTheDocument()
    expect(screen.getByText('Two')).toBeInTheDocument()

    rerender(
      <Stack direction="row" spacing={1}>
        <span>One</span>
        <span>Two</span>
      </Stack>,
    )
    expect(screen.getByText('One').parentElement).toHaveStyle({ flexDirection: 'row' })
  })

  it('uses gap when useGap is enabled and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(
      <Stack ref={ref} useGap spacing={3}>
        <span>Gap child</span>
      </Stack>,
    )

    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveStyle({ gap: '24px' })
  })
})
