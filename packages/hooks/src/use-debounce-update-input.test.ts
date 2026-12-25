import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useDebounceUpdateInput from './use-debounce-update-input'

describe('useDebounceUpdateInput', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('updates input immediately and debounced value after the delay', () => {
    const { result } = renderHook(() => useDebounceUpdateInput(400))

    act(() => {
      result.current.handleChangeInputValue('ih')
      result.current.handleChangeInputValue('ihoku')
    })

    expect(result.current.inputValue).toBe('ihoku')
    expect(result.current.debouncedValue).toBe('')

    act(() => {
      vi.advanceTimersByTime(400)
    })

    expect(result.current.debouncedValue).toBe('ihoku')
  })
})
