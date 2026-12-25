import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CircularProgress, LinearProgress } from './Progress'
import { renderWithTheme } from './test/render'

describe('LinearProgress', () => {
  it('uses a determinate value, label, and formatted percentage', () => {
    renderWithTheme(<LinearProgress label="Upload" value={42} showValue formatValue={(value) => `${value} done`} />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '42')
    expect(screen.getByText('Upload')).toBeInTheDocument()
    expect(screen.getByText('42 done')).toBeInTheDocument()
  })

  it('falls back to indeterminate when no value is provided', () => {
    renderWithTheme(<LinearProgress />)
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
  })

  it('forwards the ref to the wrapping box', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<LinearProgress ref={ref} value={10} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})

describe('CircularProgress', () => {
  it('shows a determinate value and label', () => {
    renderWithTheme(<CircularProgress label="Sync" value={75} showValue />)

    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '75')
    expect(screen.getByText('75%')).toBeInTheDocument()
    expect(screen.getByText('Sync')).toBeInTheDocument()
  })

  it('forwards the ref to the wrapping box', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(<CircularProgress ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
