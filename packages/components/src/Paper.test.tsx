import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Paper from './Paper'
import { renderWithTheme } from './test/render'

describe('Paper', () => {
  it('renders children with padding and a bordered variant', () => {
    renderWithTheme(
      <Paper padding={2} bordered>
        Surface
      </Paper>,
    )

    const paper = screen.getByText('Surface')
    expect(paper).toBeInTheDocument()
    expect(paper).toHaveStyle({ padding: '16px' })
  })

  it('forwards the ref to the paper root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<Paper ref={ref}>Ref paper</Paper>)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
