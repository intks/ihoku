import { act, renderHook } from '@testing-library/react'
import { createRef, useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import useDeepCompareEffect from './use-deep-compare-effect'
import useDefault from './use-default'
import useFirstMountState from './use-first-mount-state'
import useLatest from './use-latest'
import useMemoizedCallback from './use-memoized-callback'
import useMergeRefs from './use-merge-refs'
import useMount from './use-mount'
import usePrevious from './use-previous'
import useQueue from './use-queue'
import useRendersCount from './use-renders-count'
import useSafeState from './use-safe-state'
import useUnmount from './use-unmount'
import useUpdateEffect from './use-update-effect'

describe('lifecycle and state hooks', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('usePrevious tracks the last committed value across updates', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 'a' },
    })

    expect(result.current).toBeUndefined()
    rerender({ value: 'b' })
    expect(result.current).toBe('a')
    rerender({ value: 'c' })
    expect(result.current).toBe('b')
  })

  it('useUpdateEffect skips mount, runs on updates, and cleans up', () => {
    const cleanup = vi.fn()
    const effect = vi.fn(() => cleanup)
    const { rerender, unmount } = renderHook(({ value }) => useUpdateEffect(effect, [value]), {
      initialProps: { value: 1 },
    })

    expect(effect).not.toHaveBeenCalled()

    rerender({ value: 2 })
    expect(effect).toHaveBeenCalledTimes(1)

    rerender({ value: 3 })
    expect(cleanup).toHaveBeenCalledTimes(1)
    expect(effect).toHaveBeenCalledTimes(2)

    unmount()
    expect(cleanup).toHaveBeenCalledTimes(2)
  })

  it('useMount runs the callback once on mount', () => {
    const callback = vi.fn()
    const { rerender } = renderHook(() => useMount(callback))

    expect(callback).toHaveBeenCalledTimes(1)
    rerender()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('useUnmount invokes the latest callback on unmount', () => {
    const first = vi.fn()
    const second = vi.fn()
    const { rerender, unmount } = renderHook(({ callback }) => useUnmount(callback), {
      initialProps: { callback: first },
    })

    rerender({ callback: second })
    unmount()

    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledTimes(1)
  })

  it('useFirstMountState is true only for the first render', () => {
    const { result, rerender } = renderHook(() => useFirstMountState())

    expect(result.current).toBe(true)
    rerender()
    expect(result.current).toBe(false)
    rerender()
    expect(result.current).toBe(false)
  })

  it('useRendersCount increments on every render', () => {
    const { result, rerender } = renderHook(() => useRendersCount())

    expect(result.current).toBe(1)
    rerender()
    expect(result.current).toBe(2)
    rerender()
    expect(result.current).toBe(3)
  })

  it('useDefault replaces only nullish values', () => {
    const { result, rerender } = renderHook(({ value }) => useDefault(value, 'fallback'), {
      initialProps: { value: undefined as string | null | undefined },
    })

    expect(result.current).toBe('fallback')
    rerender({ value: null })
    expect(result.current).toBe('fallback')
    rerender({ value: '' })
    expect(result.current).toBe('')
    rerender({ value: 'ready' })
    expect(result.current).toBe('ready')
  })

  it('useSafeState supports lazy init, functional updates, and ignores updates after unmount', () => {
    const { result, unmount } = renderHook(() => useSafeState(() => 1))

    expect(result.current[0]).toBe(1)

    act(() => {
      result.current[1]((prev) => prev + 1)
    })
    expect(result.current[0]).toBe(2)

    const setSafeState = result.current[1]
    unmount()

    expect(() => {
      setSafeState(99)
    }).not.toThrow()
  })

  it('useLatest keeps a stable ref with the newest value', () => {
    const { result, rerender } = renderHook(({ value }) => useLatest(value), {
      initialProps: { value: 1 },
    })
    const firstRef = result.current

    rerender({ value: 2 })
    expect(result.current).toBe(firstRef)
    expect(result.current.current).toBe(2)
  })

  it('useMemoizedCallback keeps a stable function that calls the latest callback', () => {
    const { result, rerender } = renderHook(({ multiplier }) => useMemoizedCallback((value: number) => value * multiplier), {
      initialProps: { multiplier: 2 },
    })

    const firstCallback = result.current
    expect(firstCallback(3)).toBe(6)

    rerender({ multiplier: 4 })
    expect(result.current).toBe(firstCallback)
    expect(result.current(3)).toBe(12)
  })

  it('useMergeRefs assigns object refs and invokes function refs', () => {
    const objectRef = createRef<HTMLDivElement>()
    const functionRef = vi.fn()
    const node = document.createElement('div')

    const { result } = renderHook(() => useMergeRefs(objectRef, functionRef, undefined))

    act(() => {
      result.current(node)
    })

    expect(objectRef.current).toBe(node)
    expect(functionRef).toHaveBeenCalledWith(node)

    act(() => {
      result.current(null as unknown as HTMLDivElement)
    })
    expect(objectRef.current).toBeNull()
    expect(functionRef).toHaveBeenLastCalledWith(null)
  })

  it('useDeepCompareEffect re-runs only when deps change deeply', () => {
    const effect = vi.fn()
    const { rerender } = renderHook(({ deps }) => useDeepCompareEffect(effect, deps), {
      initialProps: { deps: [{ id: 1, nested: { ok: true } }] },
    })

    expect(effect).toHaveBeenCalledTimes(1)

    rerender({ deps: [{ id: 1, nested: { ok: true } }] })
    expect(effect).toHaveBeenCalledTimes(1)

    rerender({ deps: [{ id: 1, nested: { ok: false } }] })
    expect(effect).toHaveBeenCalledTimes(2)
  })

  it('useQueue supports enqueue, dequeue, peek, clear, and empty dequeue', () => {
    const { result } = renderHook(() => useQueue<number>([1]))

    expect(result.current.peek()).toBe(1)
    expect(result.current.size).toBe(1)

    act(() => {
      result.current.enqueue(2)
      result.current.enqueue(3)
    })
    expect(result.current.queue).toEqual([1, 2, 3])

    let first: number | undefined
    act(() => {
      first = result.current.dequeue()
    })
    expect(first).toBe(1)
    expect(result.current.queue).toEqual([2, 3])

    act(() => {
      result.current.clear()
    })
    expect(result.current.queue).toEqual([])
    expect(result.current.size).toBe(0)
    expect(result.current.peek()).toBeUndefined()

    let empty: number | undefined
    act(() => {
      empty = result.current.dequeue()
    })
    expect(empty).toBeUndefined()
  })

  it('useQueue keeps dequeue consistent across same-tick mutations', () => {
    const { result } = renderHook(() => {
      const queue = useQueue<string>()
      const [, setTick] = useState(0)
      return { queue, setTick }
    })

    act(() => {
      result.current.queue.enqueue('a')
      result.current.queue.enqueue('b')
    })

    let dequeued: string | undefined
    act(() => {
      dequeued = result.current.queue.dequeue()
    })
    expect(dequeued).toBe('a')
    expect(result.current.queue.peek()).toBe('b')
  })
})
