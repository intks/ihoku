import type { ReactNode } from 'react'
import { forwardRef } from 'react'

import { Box } from '@mui/material'
import type { Theme, SxProps } from '@mui/material/styles'

import { getTabPanelA11yProps, useTabsContext } from './Tabs'

export interface TabPanelProps {
  children?: ReactNode
  value: string
  sx?: SxProps<Theme>
}

const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>((props, ref) => {
  const { children, value, sx, ...other } = props
  const { currentTab, name } = useTabsContext()
  const isActive = currentTab === value

  return (
    <Box
      ref={ref}
      role='tabpanel'
      hidden={!isActive}
      tabIndex={isActive ? 0 : -1}
      sx={sx}
      {...getTabPanelA11yProps(name, value)}
      {...other}
    >
      {children}
    </Box>
  )
})

TabPanel.displayName = 'TabPanel'

export default TabPanel
