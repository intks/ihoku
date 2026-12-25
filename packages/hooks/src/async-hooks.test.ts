import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useAsync from './use-async'
import useClipboard from './use-clipboard'
import useCopy from './use-copy'
import useFetch from './use-fetch'
import useIdle from './use-idle'
import useOnline from './use-online'

describe('async and browser API hooks', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('useAsync loads data immediately and can reset', async () => {
    vi.useRealTimers()
    const asyncFunction = vi.fn().mockResolvedValue('ok')
    const { result } = renderHook(() => useAsync(asyncFunction))

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
    expect(result.current.data).toBe('ok')
    expect(result.current.error).toBeNull()

    act(() => {
      result.current.reset()
    })
    expect(result.current.data).toBeNull()
  })

  it('useAsync captures errors and can skip the initial execute', async () => {
    vi.useRealTimers()
    const asyncFunction = vi.fn().mockRejectedValue('boom')
    const { result } = renderHook(() => useAsync(asyncFunction, { immediate: false }))

    expect(asyncFunction).not.toHaveBeenCalled()
    expect(result.current.loading).toBe(false)

    await act(async () => {
      await result.current.execute()
    })

    expect(result.current.error).toEqual(new Error('boom'))
    expect(result.current.data).toBeNull()
  })

  it('useFetch loads JSON, handles HTTP errors, and skips a null url', async () => {
    vi.useRealTimers()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1 }),
    })

    const success = renderHook(() => useFetch<{ id: number }>('/api/item'))
    await waitFor(() => {
      expect(success.result.current.data).toEqual({ id: 1 })
    })

    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({}),
    })
    const failure = renderHook(() => useFetch('/api/fail'))
    await waitFor(() => {
      expect(failure.result.current.error?.message).toBe('HTTP error! status: 500')
    })

    const skipped = renderHook(() => useFetch(null))
    expect(skipped.result.current.loading).toBe(false)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('useFetch calls onSuccess and can refetch', async () => {
    vi.useRealTimers()
    const onSuccess = vi.fn()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    })
    vi.stubGlobal('fetch', fetchMock)

    const { result } = renderHook(() => useFetch('/api/ok', { onSuccess }))
    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledWith({ ok: true })
    })

    await act(async () => {
      await result.current.refetch()
    })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('useOnline reflects navigator connectivity events', () => {
    const { result } = renderHook(() => useOnline())
    expect(typeof result.current).toBe('boolean')

    act(() => {
      window.dispatchEvent(new Event('offline'))
    })
    expect(result.current).toBe(false)

    act(() => {
      window.dispatchEvent(new Event('online'))
    })
    expect(result.current).toBe(true)
  })

  it('useCopy writes text and records the copied value', async () => {
    vi.useRealTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    const { result } = renderHook(() => useCopy())
    let copied = false
    await act(async () => {
      copied = await result.current.copy('hello')
    })

    expect(copied).toBe(true)
    expect(writeText).toHaveBeenCalledWith('hello')
    expect(result.current.copiedText).toBe('hello')
  })

  it('useCopy returns false when clipboard is unavailable or write fails', async () => {
    vi.useRealTimers()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    })

    const unsupported = renderHook(() => useCopy())
    let copied = true
    await act(async () => {
      copied = await unsupported.result.current.copy('hello')
    })
    expect(copied).toBe(false)
    expect(warn).toHaveBeenCalled()

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
    })
    const failing = renderHook(() => useCopy())
    await act(async () => {
      copied = await failing.result.current.copy('hello')
    })
    expect(copied).toBe(false)
    expect(failing.result.current.copiedText).toBeNull()
  })

  it('useClipboard sets copied, resets after timeout, and reports errors', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const onSuccess = vi.fn()
    const onError = vi.fn()
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    const { result } = renderHook(() => useClipboard({ timeout: 500, onSuccess, onError }))

    await act(async () => {
      await result.current.copy('clip')
    })
    expect(result.current.copied).toBe(true)
    expect(onSuccess).toHaveBeenCalledTimes(1)

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(result.current.copied).toBe(false)

    writeText.mockRejectedValueOnce(new Error('nope'))
    await act(async () => {
      await result.current.copy('clip')
    })
    expect(result.current.copied).toBe(false)
    expect(result.current.error?.message).toBe('nope')
    expect(onError).toHaveBeenCalled()
  })

  it('useIdle becomes idle after timeout and resets on activity', () => {
    const { result } = renderHook(() => useIdle({ timeout: 1000 }))
    expect(result.current).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)

    act(() => {
      window.dispatchEvent(new Event('mousemove'))
    })
    expect(result.current).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(result.current).toBe(true)
  })
})
