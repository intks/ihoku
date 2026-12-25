import { describe, expect, it } from 'vitest'

import { PRIMARY, pxToRem, remToPx, theme } from './index'

describe('theme utilities', () => {
  it('creates a light theme with the library primary color', () => {
    const lightTheme = theme('light')

    expect(lightTheme.palette.mode).toBe('light')
    expect(lightTheme.palette.primary.main).toBe(PRIMARY.main)
    expect(lightTheme.customShadows.card).toBeTruthy()
    expect(lightTheme.typography.fontFamily).toContain('Inter')
    expect(lightTheme.typography.fontFamily).toContain('Segoe UI')
  })

  it('converts between rem and px', () => {
    expect(pxToRem(16)).toBe('1rem')
    expect(remToPx('1rem')).toBe(16)
  })
})
