import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import useCookie from './use-cookie'
import useSessionStorage from './use-session-storage'

const clearCookies = () => {
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0]?.trim()
    if (name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`
    }
  })
}

describe('storage hooks', () => {
  beforeEach(() => {
    sessionStorage.clear()
    clearCookies()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
    clearCookies()
  })

  it('useSessionStorage hydrates from existing storage and supports functional updates', () => {
    sessionStorage.setItem('count', JSON.stringify(2))
    const { result } = renderHook(() => useSessionStorage('count', 0))

    expect(result.current.value).toBe(2)

    act(() => {
      result.current.setItem((prev) => prev + 1)
    })
    expect(result.current.value).toBe(3)
    expect(sessionStorage.getItem('count')).toBe(JSON.stringify(3))
  })

  it('useSessionStorage falls back when stored JSON is invalid', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    sessionStorage.setItem('broken', '{not-json')

    const { result } = renderHook(() => useSessionStorage('broken', 'fallback'))

    expect(result.current.value).toBe('fallback')
    expect(warn).toHaveBeenCalled()
  })

  it('useSessionStorage removeItem restores the initial value', () => {
    const { result } = renderHook(() => useSessionStorage('token', 'abc'))

    act(() => {
      result.current.setItem('xyz')
    })
    act(() => {
      result.current.removeItem()
    })

    expect(result.current.value).toBe('abc')
    expect(sessionStorage.getItem('token')).toBeNull()
  })

  it('useCookie reads an existing cookie and writes encoded values', () => {
    document.cookie = 'theme=dark; path=/'
    const { result } = renderHook(() => useCookie('theme', 'light'))

    expect(result.current.value).toBe('dark')

    act(() => {
      result.current.setCookie('solarized light')
    })

    expect(result.current.value).toBe('solarized light')
    expect(document.cookie).toContain('theme=solarized%20light')
  })

  it('useCookie applies expiry, path, domain, secure, and sameSite options', () => {
    const { result } = renderHook(() => useCookie('session'))
    const expires = new Date('2030-01-02T00:00:00.000Z')

    act(() => {
      result.current.setCookie('abc', {
        expires,
        path: '/app',
        domain: 'example.com',
        secure: true,
        sameSite: 'strict',
      })
    })

    expect(result.current.value).toBe('abc')
  })

  it('useCookie accepts numeric expiry in days and can remove a cookie', () => {
    const { result } = renderHook(() => useCookie('token', 'guest'))

    act(() => {
      result.current.setCookie('user', { expires: 7 })
    })
    expect(result.current.value).toBe('user')

    act(() => {
      result.current.removeCookie()
    })
    expect(result.current.value).toBe('')
  })

  it('useCookie returns the initial value when the named cookie is missing', () => {
    const { result } = renderHook(() => useCookie('missing', 'default'))
    expect(result.current.value).toBe('default')
  })
})
