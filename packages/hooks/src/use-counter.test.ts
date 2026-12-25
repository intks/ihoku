import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import useCounter from './use-counter'

describe('useCounter', () => {
  it('increments, decrements, and resets', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 2, step: 2 }))

    expect(result.current.count).toBe(2)

    act(() => {
      result.current.increment()
    })
    expect(result.current.count).toBe(4)

    act(() => {
      result.current.decrement()
    })
    expect(result.current.count).toBe(2)

    act(() => {
      result.current.setCount(10)
    })
    expect(result.current.count).toBe(10)

    act(() => {
      result.current.reset()
    })
    expect(result.current.count).toBe(2)
  })

  it('clamps values to min and max', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 1, min: 0, max: 2 }))

    act(() => {
      result.current.decrement()
      result.current.decrement()
    })
    expect(result.current.count).toBe(0)

    act(() => {
      result.current.setCount(9)
    })
    expect(result.current.count).toBe(2)
  })
})
