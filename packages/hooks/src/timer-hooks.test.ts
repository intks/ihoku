import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useCountdownDate, useCountdownSeconds } from './use-countdown'
import useInterval from './use-interval'
import useRaf from './use-raf'
import useThrottle from './use-throttle'
import useTimeout from './use-timeout'

describe('timer hooks', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('useTimeout does not schedule when delay is null and reschedules when delay changes', () => {
    const callback = vi.fn()
    const { rerender } = renderHook(({ delay }) => useTimeout(callback, delay), {
      initialProps: { delay: null as number | null },
    })

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(callback).not.toHaveBeenCalled()

    rerender({ delay: 200 })
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('useTimeout reset restarts the delay and unmount clears the timer', () => {
    const callback = vi.fn()
    const { result, unmount } = renderHook(() => useTimeout(callback, 300))

    act(() => {
      vi.advanceTimersByTime(200)
      result.current.reset()
      vi.advanceTimersByTime(200)
    })
    expect(callback).not.toHaveBeenCalled()

    unmount()
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(callback).not.toHaveBeenCalled()
  })

  it('useInterval can run immediately and pause when delay is null', () => {
    const callback = vi.fn()
    const { rerender } = renderHook(({ delay }) => useInterval(callback, delay, { immediate: true }), {
      initialProps: { delay: 100 as number | null },
    })

    expect(callback).toHaveBeenCalledTimes(1)

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(callback).toHaveBeenCalledTimes(3)

    rerender({ delay: null })
    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it('useThrottle fires immediately, then trailing after the delay', () => {
    const callback = vi.fn()
    const { result } = renderHook(() => useThrottle(callback, 100))

    act(() => {
      result.current('a')
      result.current('b')
      result.current('c')
    })
    expect(callback).toHaveBeenCalledTimes(1)
    expect(callback).toHaveBeenLastCalledWith('a')

    act(() => {
      vi.advanceTimersByTime(100)
    })
    expect(callback).toHaveBeenCalledTimes(2)
    expect(callback).toHaveBeenLastCalledWith('c')
  })

  it('useCountdownDate formats remaining time and ticks every second', () => {
    vi.setSystemTime(new Date(2026, 0, 1, 0, 0, 0))
    const targetDate = new Date(2026, 0, 2, 1, 2, 3)
    const { result } = renderHook(() => useCountdownDate(targetDate))

    expect(result.current).toEqual({
      days: '01',
      hours: '01',
      minutes: '02',
      seconds: '03',
    })

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current.seconds).toBe('02')
  })

  it('useCountdownDate uses the placeholder before the first effect flush', () => {
    vi.setSystemTime(new Date(2026, 0, 1, 0, 0, 0))
    const { result } = renderHook(() => useCountdownDate(new Date(2026, 0, 1, 0, 0, 5), 'wait'))

    expect(result.current.seconds).toBe('05')
  })

  it('useCountdownSeconds starts, ticks down, stops at zero, and resets', () => {
    const { result } = renderHook(() => useCountdownSeconds(2))

    expect(result.current.value).toBe(2)
    expect(result.current.isCounting).toBe(false)

    act(() => {
      result.current.start()
    })
    expect(result.current.isCounting).toBe(true)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current.value).toBe(1)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current.value).toBe(0)
    expect(result.current.isCounting).toBe(false)

    act(() => {
      result.current.reset()
    })
    expect(result.current.value).toBe(2)
    expect(result.current.isCounting).toBe(false)
  })

  it('useCountdownSeconds can set the remaining value manually', () => {
    const { result } = renderHook(() => useCountdownSeconds(10))

    act(() => {
      result.current.setValue(4)
    })
    expect(result.current.value).toBe(4)
  })

  it('useRaf invokes the callback while active and stops when inactive', () => {
    const callback = vi.fn()
    const { rerender, unmount } = renderHook(({ active }) => useRaf(callback, active), {
      initialProps: { active: true },
    })

    act(() => {
      vi.advanceTimersToNextFrame()
    })
    expect(callback).toHaveBeenCalled()

    const callsAfterFirstFrame = callback.mock.calls.length
    rerender({ active: false })

    act(() => {
      vi.advanceTimersToNextFrame()
      vi.advanceTimersToNextFrame()
    })
    expect(callback).toHaveBeenCalledTimes(callsAfterFirstFrame)

    unmount()
  })
})
