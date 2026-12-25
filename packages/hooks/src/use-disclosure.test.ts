import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import useDisclosure from './use-disclosure'

describe('useDisclosure', () => {
  it('starts closed by default and can open, close, and toggle', () => {
    const { result } = renderHook(() => useDisclosure())

    expect(result.current.isOpen).toBe(false)

    act(() => {
      result.current.onOpen()
    })
    expect(result.current.isOpen).toBe(true)

    act(() => {
      result.current.onClose()
    })
    expect(result.current.isOpen).toBe(false)

    act(() => {
      result.current.onToggle()
    })
    expect(result.current.isOpen).toBe(true)
  })

  it('honors the initial isOpen value and callbacks', () => {
    const onOpen = vi.fn()
    const onClose = vi.fn()
    const { result } = renderHook(() => useDisclosure({ isOpen: true, onOpen, onClose }))

    expect(result.current.isOpen).toBe(true)

    act(() => {
      result.current.onClose()
    })
    expect(onClose).toHaveBeenCalledTimes(1)

    act(() => {
      result.current.onOpen()
    })
    expect(onOpen).toHaveBeenCalledTimes(1)
  })
})
