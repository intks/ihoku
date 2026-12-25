import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import useLocalStorage from './use-local-storage'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('reads the initial value and persists updates', () => {
    const { result } = renderHook(() => useLocalStorage('theme', 'light'))

    expect(result.current.value).toBe('light')
    expect(localStorage.getItem('theme')).toBe(JSON.stringify('light'))

    act(() => {
      result.current.setItem('dark')
    })

    expect(result.current.value).toBe('dark')
    expect(localStorage.getItem('theme')).toBe(JSON.stringify('dark'))
  })

  it('hydrates from an existing stored value', () => {
    localStorage.setItem('count', JSON.stringify(7))

    const { result } = renderHook(() => useLocalStorage('count', 0))
    expect(result.current.value).toBe(7)
  })

  it('supports functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('count', 1))

    act(() => {
      result.current.setItem((previous) => previous + 2)
    })

    expect(result.current.value).toBe(3)
  })
})
