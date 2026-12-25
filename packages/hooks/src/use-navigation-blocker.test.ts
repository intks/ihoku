import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import useNavigationBlocker, { useBlockOnBeforeUnload } from './use-navigation-blocker'

describe('useNavigationBlocker', () => {
  it('registers a beforeunload listener while blocking is enabled', () => {
    const { unmount } = renderHook(() =>
      useNavigationBlocker({
        shouldBlockRoute: true,
      }),
    )

    const event = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent
    window.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)

    unmount()

    const afterUnmount = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent
    window.dispatchEvent(afterUnmount)
    expect(afterUnmount.defaultPrevented).toBe(false)
  })

  it('does not block when shouldBlockRoute is false', () => {
    renderHook(() =>
      useNavigationBlocker({
        shouldBlockRoute: false,
      }),
    )

    const event = new Event('beforeunload', { cancelable: true }) as BeforeUnloadEvent
    window.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)
  })
})

describe('useBlockOnBeforeUnload', () => {
  it('invokes the callback only when the condition is true', () => {
    const callback = vi.fn(() => 'blocked')
    const { rerender } = renderHook(
      ({ enabled }) => useBlockOnBeforeUnload(callback, enabled),
      { initialProps: { enabled: false } },
    )

    window.dispatchEvent(new Event('beforeunload', { cancelable: true }))
    expect(callback).not.toHaveBeenCalled()

    rerender({ enabled: true })
    window.dispatchEvent(new Event('beforeunload', { cancelable: true }))
    expect(callback).toHaveBeenCalledTimes(1)
  })
})
