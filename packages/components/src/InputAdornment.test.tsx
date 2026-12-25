import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import InputAdornment from './InputAdornment'
import { renderWithTheme } from './test/render'

describe('InputAdornment', () => {
  it('renders adornment content', () => {
    renderWithTheme(<InputAdornment position='end'>kg</InputAdornment>)

    expect(screen.getByText('kg')).toBeInTheDocument()
  })
})
