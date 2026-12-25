import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import TextField from './TextField'
import { renderWithTheme } from './test/render'

describe('TextField', () => {
  it('associates the label with the input', () => {
    renderWithTheme(<TextField label='Email' />)

    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('shows a character counter when maxLength is set', () => {
    renderWithTheme(<TextField label='Bio' value='Hi' maxLength={10} />)

    expect(screen.getByText('2/10')).toBeInTheDocument()
  })

  it('toggles password visibility with an accessible button', async () => {
    const user = userEvent.setup()
    renderWithTheme(<TextField label='Password' type='password' defaultValue='secret' />)

    const input = screen.getByLabelText('Password')
    expect(input).toHaveAttribute('type', 'password')

    await user.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute('aria-pressed', 'true')
  })
})
