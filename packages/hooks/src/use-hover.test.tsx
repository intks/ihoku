import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useHover from './use-hover'

const HoverTarget = ({ delay = 0 }: { delay?: number }) => {
  const { ref, isHover } = useHover(delay)

  return (
    <div ref={ref} data-testid='hover-target'>
      {isHover ? 'hovered' : 'idle'}
    </div>
  )
}

describe('useHover', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('sets isHover on mouse enter and clears it on mouse leave', () => {
    render(<HoverTarget />)
    const target = screen.getByTestId('hover-target')

    expect(target).toHaveTextContent('idle')

    act(() => {
      target.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }))
    })
    expect(target).toHaveTextContent('hovered')

    act(() => {
      target.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }))
    })
    expect(target).toHaveTextContent('idle')
  })

  it('delays hover activation when a delay is provided', () => {
    render(<HoverTarget delay={200} />)
    const target = screen.getByTestId('hover-target')

    act(() => {
      target.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }))
    })
    expect(target).toHaveTextContent('idle')

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(target).toHaveTextContent('hovered')
  })
})
