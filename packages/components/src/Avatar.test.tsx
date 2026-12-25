import { createRef } from 'react'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Avatar, { AvatarGroupComponent as AvatarGroup } from './Avatar'
import { renderWithTheme } from './test/render'

describe('Avatar', () => {
  it('renders initials or an image and applies named sizes', () => {
    const { rerender } = renderWithTheme(<Avatar size="small">AL</Avatar>)
    expect(screen.getByText('AL')).toBeInTheDocument()
    expect(screen.getByText('AL').closest('.MuiAvatar-root')).toHaveStyle({ width: '32px', height: '32px' })

    rerender(<Avatar src="/user.png" alt="User photo" size="large" />)
    expect(screen.getByRole('img', { name: 'User photo' }).closest('.MuiAvatar-root')).toHaveStyle({
      width: '56px',
      height: '56px',
    })
  })

  it('honors customSize and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(
      <Avatar ref={ref} customSize={72}>
        XL
      </Avatar>,
    )

    expect(ref.current).toHaveStyle({ width: '72px', height: '72px' })
  })
})

describe('AvatarGroup', () => {
  it('limits visible avatars and shows a surplus count', () => {
    renderWithTheme(
      <AvatarGroup max={2}>
        <Avatar>A</Avatar>
        <Avatar>B</Avatar>
        <Avatar>C</Avatar>
      </AvatarGroup>,
    )

    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('forwards the ref to the group root', () => {
    const ref = createRef<HTMLDivElement>()
    renderWithTheme(
      <AvatarGroup ref={ref} spacing="small">
        <Avatar>A</Avatar>
      </AvatarGroup>,
    )
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
  })
})
