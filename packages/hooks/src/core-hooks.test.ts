import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useClickOutside from './use-click-outside'
import useDefault from './use-default'
import useFirstMountState from './use-first-mount-state'
import useInterval from './use-interval'
import useLatest from './use-latest'
import useLockBodyScroll from './use-lock-body-scroll'
import useMediaQuery from './use-media-query'
import useMount from './use-mount'
import useOnline from './use-online'
import usePrevious from './use-previous'
import useQueue from './use-queue'
import useRendersCount from './use-renders-count'
import useSafeState from './use-safe-state'
import useSessionStorage from './use-session-storage'
import useTimeout from './use-timeout'
import useTitle from './use-title'
import useUnmount from './use-unmount'
import useUpdateEffect from './use-update-effect'
import useWindowSize from './use-window-size'

describe('core hooks', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    sessionStorage.clear()
    document.title = 'original'
    document.body.style.overflow = 'auto'
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('usePrevious returns the previous value after an update', () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 1 },
    })

    expect(result.current).toBeUndefined()
    rerender({ value: 2 })
    expect(result.current).toBe(1)
  })

  it('useTimeout fires after the delay and can be cleared', () => {
    const callback = vi.fn()
    const { result } = renderHook(() => useTimeout(callback, 250))

    act(() => {
      vi.advanceTimersByTime(250)
    })
    expect(callback).toHaveBeenCalledTimes(1)

    act(() => {
      result.current.reset()
      result.current.clear()
      vi.advanceTimersByTime(250)
    })
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('useInterval invokes the callback on each tick', () => {
    const callback = vi.fn()
    renderHook(() => useInterval(callback, 100))

    act(() => {
      vi.advanceTimersByTime(300)
    })
    expect(callback).toHaveBeenCalledTimes(3)
  })

  it('useOnline tracks navigator online state', () => {
    const { result } = renderHook(() => useOnline())
    expect(result.current).toBe(true)

    act(() => {
      window.dispatchEvent(new Event('offline'))
    })
    expect(result.current).toBe(false)

    act(() => {
      window.dispatchEvent(new Event('online'))
    })
    expect(result.current).toBe(true)
  })

  it('useMount and useUnmount run lifecycle callbacks', () => {
    const onMount = vi.fn()
    const onUnmount = vi.fn()

    const { unmount } = renderHook(() => {
      useMount(onMount)
      useUnmount(onUnmount)
    })

    expect(onMount).toHaveBeenCalledTimes(1)
    unmount()
    expect(onUnmount).toHaveBeenCalledTimes(1)
  })

  it('useWindowSize returns the current viewport size', () => {
    const { result } = renderHook(() => useWindowSize())
    expect(result.current.width).toBe(window.innerWidth)
    expect(result.current.height).toBe(window.innerHeight)
  })

  it('useTitle updates and restores document title', () => {
    const { unmount } = renderHook(() => useTitle('Hooks'))
    expect(document.title).toBe('Hooks')
    unmount()
    expect(document.title).toBe('original')
  })

  it('useQueue enqueues and dequeues items', () => {
    const { result } = renderHook(() => useQueue<string>(['a']))

    act(() => {
      result.current.enqueue('b')
    })
    expect(result.current.queue).toEqual(['a', 'b'])
    expect(result.current.peek()).toBe('a')

    let dequeued: string | undefined
    act(() => {
      dequeued = result.current.dequeue()
    })
    expect(dequeued).toBe('a')
    expect(result.current.size).toBe(1)
  })

  it('useSessionStorage persists values for the session', () => {
    const { result } = renderHook(() => useSessionStorage('token', 'abc'))

    act(() => {
      result.current.setItem('xyz')
    })
    expect(result.current.value).toBe('xyz')
    expect(sessionStorage.getItem('token')).toBe(JSON.stringify('xyz'))

    act(() => {
      result.current.removeItem()
    })
    expect(result.current.value).toBe('abc')
  })

  it('useClickOutside calls the handler when clicking outside the ref', () => {
    const handler = vi.fn()
    const { result } = renderHook(() => useClickOutside<HTMLDivElement>({ handler }))
    const element = document.createElement('div')
    document.body.appendChild(element)
    result.current.current = element

    act(() => {
      document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalled()

    document.body.removeChild(element)
  })

  it('useMediaQuery reads matchMedia', () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('min-width'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
      onchange: null,
    }))

    const { result } = renderHook(() => useMediaQuery('(min-width: 600px)'))
    expect(result.current).toBe(true)
  })

  it('useLockBodyScroll toggles overflow', () => {
    const { rerender } = renderHook(({ locked }) => useLockBodyScroll(locked), {
      initialProps: { locked: true },
    })
    expect(document.body.style.overflow).toBe('hidden')

    rerender({ locked: false })
    expect(document.body.style.overflow).toBe('auto')
  })

  it('useLockBodyScroll keeps overflow hidden until every concurrent lock is released', () => {
    document.body.style.overflow = 'auto'
    const first = renderHook(({ locked }) => useLockBodyScroll(locked), {
      initialProps: { locked: true },
    })
    const second = renderHook(({ locked }) => useLockBodyScroll(locked), {
      initialProps: { locked: true },
    })

    expect(document.body.style.overflow).toBe('hidden')

    first.rerender({ locked: false })
    expect(document.body.style.overflow).toBe('hidden')

    second.unmount()
    expect(document.body.style.overflow).toBe('auto')
  })

  it('useFirstMountState is true only on the first render', () => {
    const { result, rerender } = renderHook(() => useFirstMountState())
    expect(result.current).toBe(true)
    rerender()
    expect(result.current).toBe(false)
  })

  it('useRendersCount increments across renders', () => {
    const { result, rerender } = renderHook(() => useRendersCount())
    expect(result.current).toBe(1)
    rerender()
    expect(result.current).toBe(2)
  })

  it('useUpdateEffect skips the first mount', () => {
    const effect = vi.fn()
    const { rerender } = renderHook(({ value }) => useUpdateEffect(effect, [value]), {
      initialProps: { value: 1 },
    })

    expect(effect).not.toHaveBeenCalled()
    rerender({ value: 2 })
    expect(effect).toHaveBeenCalledTimes(1)
  })

  it('useSafeState updates while mounted', () => {
    const { result } = renderHook(() => useSafeState(0))

    act(() => {
      result.current[1](5)
    })
    expect(result.current[0]).toBe(5)
  })

  it('useLatest always exposes the newest value', () => {
    const { result, rerender } = renderHook(({ value }) => useLatest(value), {
      initialProps: { value: 'a' },
    })
    rerender({ value: 'b' })
    expect(result.current.current).toBe('b')
  })

  it('useDefault falls back when the value is nullish', () => {
    const { result, rerender } = renderHook(({ value }) => useDefault(value, 'fallback'), {
      initialProps: { value: null as string | null },
    })
    expect(result.current).toBe('fallback')
    rerender({ value: 'ready' })
    expect(result.current).toBe('ready')
  })
})
