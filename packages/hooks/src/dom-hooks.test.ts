import { act, renderHook } from '@testing-library/react'
import type { MouseEvent } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useBreakpoint from './use-breakpoint'
import useClickOutside from './use-click-outside'
import useDarkMode from './use-dark-mode'
import useDoubleClick from './use-double-click'
import useEventListener from './use-event-listener'
import useFocus from './use-focus'
import useKeyDown from './use-key-down'
import useLockBodyScroll from './use-lock-body-scroll'
import useLongPress from './use-long-press'
import useMediaQuery from './use-media-query'
import useScroll from './use-scroll'
import useShiftKeydown from './use-shift-keydown'
import useTitle from './use-title'
import useWindowFocus from './use-window-focus'
import useWindowSize from './use-window-size'

const dispatchKey = (
  type: 'keydown' | 'keyup',
  init: KeyboardEventInit & { keyCode?: number },
  target: EventTarget = window,
) => {
  const event = new KeyboardEvent(type, { bubbles: true, cancelable: true, ...init })
  if (init.keyCode !== undefined) {
    Object.defineProperty(event, 'keyCode', { get: () => init.keyCode })
  }
  target.dispatchEvent(event)
  return event
}

const mockMatchMedia = (matcher: (query: string) => boolean) => {
  const listeners = new Map<string, Set<(event: MediaQueryListEvent) => void>>()

  window.matchMedia = vi.fn().mockImplementation((query: string) => {
    const mediaListeners = listeners.get(query) ?? new Set()
    listeners.set(query, mediaListeners)

    return {
      matches: matcher(query),
      media: query,
      onchange: null,
      addEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        mediaListeners.add(listener)
      },
      removeEventListener: (_event: string, listener: (event: MediaQueryListEvent) => void) => {
        mediaListeners.delete(listener)
      },
      addListener: (listener: (event: MediaQueryListEvent) => void) => {
        mediaListeners.add(listener)
      },
      removeListener: (listener: (event: MediaQueryListEvent) => void) => {
        mediaListeners.delete(listener)
      },
      dispatchEvent: vi.fn(),
    }
  })

  return {
    emit(query: string, matches: boolean) {
      listeners.get(query)?.forEach((listener) => {
        listener({ matches, media: query } as MediaQueryListEvent)
      })
    },
  }
}

describe('DOM and interaction hooks', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    document.body.style.overflow = 'auto'
    document.title = 'original'
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    document.body.innerHTML = ''
  })

  it('useClickOutside ignores inside clicks and respects enabled', () => {
    const handler = vi.fn()
    const { result, rerender } = renderHook(({ enabled }) => useClickOutside<HTMLDivElement>({ handler, enabled }), {
      initialProps: { enabled: true },
    })

    const inside = document.createElement('div')
    const outside = document.createElement('button')
    document.body.append(inside, outside)
    result.current.current = inside

    act(() => {
      inside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(handler).not.toHaveBeenCalled()

    act(() => {
      outside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalledTimes(1)

    rerender({ enabled: false })
    act(() => {
      outside.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('useEventListener binds to window or a custom element and can be disabled', () => {
    const handler = vi.fn()
    const element = document.createElement('div')
    document.body.appendChild(element)

    const { rerender } = renderHook(
      ({ enabled, target }) => useEventListener('click', handler, target, { enabled }),
      { initialProps: { enabled: true, target: element as HTMLElement | undefined } },
    )

    act(() => {
      element.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalledTimes(1)

    rerender({ enabled: false, target: element })
    act(() => {
      element.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    expect(handler).toHaveBeenCalledTimes(1)

    rerender({ enabled: true, target: undefined })
    act(() => {
      window.dispatchEvent(new MouseEvent('click'))
    })
    expect(handler).toHaveBeenCalledTimes(2)
  })

  it('useKeyDown matches aliases, modifiers, arrays, and function filters', () => {
    const handler = vi.fn()
    renderHook(() => useKeyDown('enter', handler))

    act(() => {
      dispatchKey('keydown', { key: 'Enter', keyCode: 13 })
    })
    expect(handler).toHaveBeenCalledTimes(1)

    const comboHandler = vi.fn()
    renderHook(() => useKeyDown('ctrl.s', comboHandler))
    act(() => {
      dispatchKey('keydown', { key: 's', keyCode: 83, ctrlKey: true })
    })
    expect(comboHandler).toHaveBeenCalledTimes(1)

    const arrayHandler = vi.fn()
    renderHook(() => useKeyDown(['esc', 'escape'], arrayHandler))
    act(() => {
      dispatchKey('keydown', { key: 'Escape', keyCode: 27 })
    })
    expect(arrayHandler).toHaveBeenCalledTimes(1)

    const functionHandler = vi.fn()
    renderHook(() => useKeyDown((event) => event.key === 'k', functionHandler))
    act(() => {
      dispatchKey('keydown', { key: 'k', keyCode: 75 })
    })
    expect(functionHandler).toHaveBeenCalledTimes(1)
  })

  it('useKeyDown exactMatch ignores extra modifiers and can listen to keyup', () => {
    const handler = vi.fn()
    renderHook(() => useKeyDown('a', handler, { exactMatch: true, events: ['keyup'] }))

    act(() => {
      dispatchKey('keyup', { key: 'a', keyCode: 65, shiftKey: true })
    })
    expect(handler).not.toHaveBeenCalled()

    act(() => {
      dispatchKey('keyup', { key: 'a', keyCode: 65 })
    })
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('useShiftKeydown requires Shift plus the given key', () => {
    const handler = vi.fn()
    renderHook(() => useShiftKeydown('a', handler))

    act(() => {
      dispatchKey('keydown', { key: 'a', keyCode: 65 })
    })
    expect(handler).not.toHaveBeenCalled()

    act(() => {
      dispatchKey('keydown', { key: 'A', keyCode: 65, shiftKey: true })
    })
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('useDoubleClick distinguishes single and double clicks', () => {
    const onDoubleClick = vi.fn()
    const onSingleClick = vi.fn()
    const { result } = renderHook(() => useDoubleClick(onDoubleClick, { threshold: 300, onSingleClick }))

    act(() => {
      result.current.onClick()
      vi.advanceTimersByTime(300)
    })
    expect(onSingleClick).toHaveBeenCalledTimes(1)
    expect(onDoubleClick).not.toHaveBeenCalled()

    act(() => {
      result.current.onClick()
      result.current.onClick()
      vi.advanceTimersByTime(300)
    })
    expect(onDoubleClick).toHaveBeenCalledTimes(1)
  })

  it('useLongPress fires after the threshold and cancels on early release', () => {
    const onLongPress = vi.fn()
    const onStart = vi.fn()
    const onFinish = vi.fn()
    const onCancel = vi.fn()
    const { result } = renderHook(() =>
      useLongPress(onLongPress, { threshold: 400, onStart, onFinish, onCancel }),
    )

    const event = {
      preventDefault: vi.fn(),
      target: document.body,
    } as unknown as MouseEvent

    act(() => {
      result.current.onMouseDown(event)
      result.current.onMouseUp(event)
    })
    expect(onStart).toHaveBeenCalledTimes(1)
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(onLongPress).not.toHaveBeenCalled()

    act(() => {
      result.current.onMouseDown(event)
      vi.advanceTimersByTime(400)
    })
    expect(onLongPress).toHaveBeenCalledTimes(1)
    expect(onFinish).toHaveBeenCalledTimes(1)
  })

  it('useFocus tracks focus state and can focus or blur the element', () => {
    const input = document.createElement('input')
    document.body.appendChild(input)

    const { result } = renderHook(() => useFocus<HTMLInputElement>())
    result.current.ref.current = input

    act(() => {
      result.current.setFocus()
    })
    expect(document.activeElement).toBe(input)
    expect(result.current.focused).toBe(true)

    act(() => {
      result.current.setBlur()
    })
    expect(result.current.focused).toBe(false)
  })

  it('useScroll reads window and element positions', () => {
    Object.defineProperty(window, 'scrollX', { configurable: true, value: 12 })
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 34 })

    const { result, rerender } = renderHook(({ element }) => useScroll({ element }), {
      initialProps: { element: window as HTMLElement | Window },
    })
    expect(result.current).toEqual({ x: 12, y: 34 })

    const scroller = document.createElement('div')
    Object.defineProperty(scroller, 'scrollLeft', { configurable: true, value: 8 })
    Object.defineProperty(scroller, 'scrollTop', { configurable: true, value: 16 })
    rerender({ element: scroller })
    expect(result.current).toEqual({ x: 8, y: 16 })
  })

  it('useWindowSize updates when the viewport resizes', () => {
    const { result } = renderHook(() => useWindowSize())

    act(() => {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: 900 })
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 500 })
      window.dispatchEvent(new Event('resize'))
    })

    expect(result.current).toEqual({ width: 900, height: 500 })
  })

  it('useWindowFocus tracks window focus and blur events', () => {
    vi.spyOn(document, 'hasFocus').mockReturnValue(true)
    const { result } = renderHook(() => useWindowFocus())
    expect(result.current).toBe(true)

    act(() => {
      window.dispatchEvent(new Event('blur'))
    })
    expect(result.current).toBe(false)

    act(() => {
      window.dispatchEvent(new Event('focus'))
    })
    expect(result.current).toBe(true)
  })

  it('useLockBodyScroll restores overflow when unlocked or unmounted', () => {
    const { rerender, unmount } = renderHook(({ locked }) => useLockBodyScroll(locked), {
      initialProps: { locked: true },
    })
    expect(document.body.style.overflow).toBe('hidden')

    rerender({ locked: false })
    expect(document.body.style.overflow).toBe('auto')

    rerender({ locked: true })
    unmount()
    expect(document.body.style.overflow).toBe('auto')
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('useLockBodyScroll restores overflow after overlapping locks unmount', () => {
    document.body.style.overflow = 'scroll'
    const first = renderHook(() => useLockBodyScroll(true))
    const second = renderHook(() => useLockBodyScroll(true))

    expect(document.body.style.overflow).toBe('hidden')
    first.unmount()
    expect(document.body.style.overflow).toBe('hidden')
    second.unmount()
    expect(document.body.style.overflow).toBe('scroll')
  })

  it('useTitle updates when the title changes and restores on unmount', () => {
    const { rerender, unmount } = renderHook(({ title }) => useTitle(title), {
      initialProps: { title: 'First' },
    })
    expect(document.title).toBe('First')

    rerender({ title: 'Second' })
    expect(document.title).toBe('Second')

    unmount()
    expect(document.title).toBe('original')
  })

  it('useMediaQuery reacts to matchMedia change events', () => {
    const media = mockMatchMedia((query) => query.includes('min-width'))
    const { result } = renderHook(() => useMediaQuery('(min-width: 600px)'))
    expect(result.current).toBe(true)

    act(() => {
      media.emit('(min-width: 600px)', false)
    })
    expect(result.current).toBe(false)
  })

  it('useBreakpoint returns the highest matching breakpoint', () => {
    mockMatchMedia((query) => query.includes('min-width: 1024px') && query.includes('max-width: 1279px'))
    const { result } = renderHook(() => useBreakpoint())
    expect(result.current).toBe('lg')
  })

  it('useDarkMode persists preference, toggles the document class, and honors initialValue', () => {
    mockMatchMedia(() => false)
    localStorage.setItem('darkMode', JSON.stringify(true))

    const { result } = renderHook(() => useDarkMode())
    expect(result.current[0]).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    act(() => {
      result.current[1]()
    })
    expect(result.current[0]).toBe(false)
    expect(localStorage.getItem('darkMode')).toBe('false')
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    const initial = renderHook(() => useDarkMode({ initialValue: true, storageKey: 'theme' }))
    expect(initial.result.current[0]).toBe(true)
  })
})
