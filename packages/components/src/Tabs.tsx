import type { ReactElement, ReactNode, SyntheticEvent } from 'react'
import { createContext, forwardRef, useContext, useEffect, useState } from 'react'

import type { TabsProps as MuiTabsProps, TabProps as MuiTabProps, SxProps, Theme } from '@mui/material'
import { Tabs as MuiTabs, Tab, Stack } from '@mui/material'

interface ContextProps {
  name: string
  currentTab: string
  handleChange: (event: SyntheticEvent, tab: string) => void
}

const TabsContext = createContext<ContextProps | null>(null)

export const useTabsContext = () => {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('useTabsContext must be used within Tabs')
  }
  return context
}

export type TabOption = {
  value: string
  label?: string
} & MuiTabProps

export type TabsProps = {
  children: ReactNode
  name: string
  options: TabOption[]
  defaultTab?: string
  /**
   * The value of the selected tab (in controlled mode)
   */
  tabValue?: string
  onChange?: (event: SyntheticEvent, tab: string) => boolean | Promise<boolean> | void
  tabsContainerSx?: SxProps<Theme>
  sx?: SxProps<Theme>
  tabSx?: SxProps<Theme>
  startAction?: ReactElement
  endAction?: ReactElement
} & MuiTabsProps

const getTabId = (name: string, value: string) => `${name}-tab-${value}`
const getTabPanelId = (name: string, value: string) => `${name}-tabpanel-${value}`

export const getTabA11yProps = (name: string, value: string) => {
  return {
    id: getTabId(name, value),
    'aria-controls': getTabPanelId(name, value),
  }
}

export const getTabPanelA11yProps = (name: string, value: string) => {
  return {
    id: getTabPanelId(name, value),
    'aria-labelledby': getTabId(name, value),
  }
}

const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      children,
      name,
      defaultTab,
      onChange,
      options,
      tabsContainerSx = {},
      sx = {},
      tabSx = {},
      startAction,
      endAction,
      tabValue,
      ...rest
    }: TabsProps,
    ref
  ) => {
    const [currentTab, setCurrentTab] = useState<string>(() => {
      return defaultTab ?? options[0]?.value ?? ''
    })

    const handleChange = async (event: SyntheticEvent, tab: string) => {
      const result = await onChange?.(event, tab)
      if (result || result === undefined) {
        setCurrentTab(tab)
      }
    }

    useEffect(() => {
      if (!tabValue) return
      setCurrentTab(tabValue)
    }, [tabValue])

    const context = {
      name,
      currentTab,
      handleChange,
    }

    return (
      <TabsContext.Provider value={context}>
        <Stack direction='row' alignItems='center' sx={tabsContainerSx}>
          {startAction}
          <MuiTabs
            ref={ref}
            value={currentTab}
            onChange={handleChange}
            aria-label={name}
            sx={{
              flex: 1,
              ...sx,
            }}
            {...rest}
          >
            {options.map(({ label, value, icon, ...optionRest }) => (
              <Tab
                key={value}
                value={value}
                label={label}
                icon={icon}
                {...getTabA11yProps(name, value)}
                sx={tabSx}
                {...optionRest}
              />
            ))}
          </MuiTabs>
          {endAction}
        </Stack>

        {children}
      </TabsContext.Provider>
    )
  }
)

Tabs.displayName = 'Tabs'

export default Tabs
