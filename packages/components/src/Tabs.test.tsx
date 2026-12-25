import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import TabPanel from './TabPanel'
import Tabs from './Tabs'
import { renderWithTheme } from './test/render'

describe('Tabs', () => {
  it('switches panels and wires tab/tabpanel accessibility attributes', async () => {
    const user = userEvent.setup()

    renderWithTheme(
      <Tabs
        name='settings'
        options={[
          { value: 'profile', label: 'Profile' },
          { value: 'account', label: 'Account' },
        ]}
      >
        <TabPanel value='profile'>Profile panel</TabPanel>
        <TabPanel value='account'>Account panel</TabPanel>
      </Tabs>
    )

    const profileTab = screen.getByRole('tab', { name: 'Profile' })
    const accountTab = screen.getByRole('tab', { name: 'Account' })

    expect(profileTab).toHaveAttribute('aria-controls', 'settings-tabpanel-profile')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Profile panel')
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-labelledby', 'settings-tab-profile')

    await user.click(accountTab)
    expect(accountTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Account panel')
  })
})
