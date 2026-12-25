import type { ReactNode, SyntheticEvent } from 'react'
import { createContext, forwardRef, useContext, useMemo, useState } from 'react'

import type { AccordionProps as MuiAccordionProps, SxProps, Theme } from '@mui/material'
import {
  Accordion as MuiAccordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material'

export interface AccordionItem {
  /**
   * Stable item identifier used for expanded state.
   */
  id: string
  /**
   * Summary content.
   */
  title: ReactNode
  /**
   * Details content.
   */
  content: ReactNode
  /**
   * Disable this item.
   */
  disabled?: boolean
  /**
   * Expand this item by default in uncontrolled mode.
   */
  defaultExpanded?: boolean
}

export type AccordionExpandedValue = string | string[] | false

type AccordionBaseProps = Pick<MuiAccordionProps, 'disableGutters' | 'square' | 'elevation'>

export interface AccordionProps extends AccordionBaseProps {
  /**
   * Declarative accordion items. Ignored when `children` is provided.
   */
  items?: AccordionItem[]
  /**
   * Composable accordion panels. Overrides `items`.
   */
  children?: ReactNode
  /**
   * Controlled expanded item id, ids, or `false` when every item is collapsed.
   */
  expanded?: AccordionExpandedValue
  /**
   * Initial expanded item id or ids in uncontrolled mode.
   */
  defaultExpanded?: string | string[]
  /**
   * Fired when the expanded set changes.
   */
  onChange?: (expanded: AccordionExpandedValue) => void
  /**
   * Allow more than one item to stay expanded.
   */
  multiple?: boolean
  /**
   * Disable every item.
   */
  disabled?: boolean
  /**
   * Custom expand icon. Defaults to a chevron.
   */
  expandIcon?: ReactNode
  sx?: SxProps<Theme>
  className?: string
}

export interface AccordionPanelProps {
  /**
   * Item identifier used by a parent `Accordion` in `items` mode. Optional for standalone panels.
   */
  id?: string
  /**
   * Summary content.
   */
  title: ReactNode
  /**
   * Details content.
   */
  children?: ReactNode
  /**
   * Controlled expanded state.
   */
  expanded?: boolean
  /**
   * Initial expanded state in uncontrolled mode.
   */
  defaultExpanded?: boolean
  /**
   * Fired when the panel toggles.
   */
  onChange?: (event: SyntheticEvent, expanded: boolean) => void
  /**
   * Disable the panel.
   */
  disabled?: boolean
  /**
   * Custom expand icon.
   */
  expandIcon?: ReactNode
  sx?: SxProps<Theme>
  className?: string
}

interface AccordionGroupContextValue {
  disabled: boolean
  expandIcon?: ReactNode
}

const AccordionGroupContext = createContext<AccordionGroupContextValue>({ disabled: false })

const ExpandMoreIcon = () => (
  <svg viewBox='0 0 24 24' fill='currentColor' width='1em' height='1em' aria-hidden>
    <path d='M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z' />
  </svg>
)

const normalizeExpandedIds = (value: AccordionExpandedValue | string | string[] | undefined): string[] => {
  if (value == null || value === false) {
    return []
  }

  return Array.isArray(value) ? value : [value]
}

const toExpandedValue = (ids: string[], multiple: boolean): AccordionExpandedValue => {
  if (multiple) {
    return ids
  }

  return ids[0] ?? false
}

const getDefaultExpandedIds = (items: AccordionItem[] | undefined, defaultExpanded?: string | string[]) => {
  if (defaultExpanded != null) {
    return normalizeExpandedIds(defaultExpanded)
  }

  return items?.filter((item) => item.defaultExpanded).map((item) => item.id) ?? []
}

export const AccordionPanel = forwardRef<HTMLDivElement, AccordionPanelProps>(
  (
    {
      title,
      children,
      expanded,
      defaultExpanded = false,
      onChange,
      disabled,
      expandIcon,
      sx,
      className,
    },
    ref
  ) => {
    const group = useContext(AccordionGroupContext)
    const isDisabled = disabled ?? group.disabled
    const resolvedExpandIcon = expandIcon ?? group.expandIcon ?? <ExpandMoreIcon />

    return (
      <MuiAccordion
        ref={ref}
        className={className}
        expanded={expanded}
        defaultExpanded={expanded === undefined ? defaultExpanded : undefined}
        disabled={isDisabled}
        disableGutters
        onChange={onChange}
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: 'none',
          backgroundImage: 'none',
          '&:before': { display: 'none' },
          '&:not(:last-of-type)': { borderBottom: 0 },
          ...sx,
        }}
      >
        <AccordionSummary expandIcon={resolvedExpandIcon}>
          {typeof title === 'string' ? (
            <Typography variant='subtitle1' component='span'>
              {title}
            </Typography>
          ) : (
            title
          )}
        </AccordionSummary>
        <AccordionDetails>{children}</AccordionDetails>
      </MuiAccordion>
    )
  }
)

AccordionPanel.displayName = 'AccordionPanel'

const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      items,
      children,
      expanded,
      defaultExpanded,
      onChange,
      multiple = false,
      disabled = false,
      expandIcon,
      disableGutters = true,
      square,
      elevation = 0,
      sx,
      className,
    },
    ref
  ) => {
    const isControlled = expanded !== undefined
    const [uncontrolledIds, setUncontrolledIds] = useState<string[]>(() =>
      getDefaultExpandedIds(items, defaultExpanded)
    )
    const expandedIds = isControlled ? normalizeExpandedIds(expanded) : uncontrolledIds

    const groupValue = useMemo(() => ({ disabled, expandIcon }), [disabled, expandIcon])

    const handleItemChange = (itemId: string) => (_event: SyntheticEvent, isExpanded: boolean) => {
      const nextIds = (() => {
        if (multiple) {
          if (isExpanded) {
            return expandedIds.includes(itemId) ? expandedIds : [...expandedIds, itemId]
          }

          return expandedIds.filter((id) => id !== itemId)
        }

        return isExpanded ? [itemId] : []
      })()

      if (!isControlled) {
        setUncontrolledIds(nextIds)
      }

      onChange?.(toExpandedValue(nextIds, multiple))
    }

    return (
      <AccordionGroupContext.Provider value={groupValue}>
        <Box
          ref={ref}
          className={className}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            ...sx,
          }}
        >
          {children ??
            items?.map((item) => (
              <MuiAccordion
                key={item.id}
                expanded={expandedIds.includes(item.id)}
                disabled={disabled || item.disabled}
                disableGutters={disableGutters}
                square={square}
                elevation={elevation}
                onChange={handleItemChange(item.id)}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  boxShadow: 'none',
                  backgroundImage: 'none',
                  '&:before': { display: 'none' },
                  '&:not(:last-of-type)': { borderBottom: 0 },
                }}
              >
                <AccordionSummary expandIcon={expandIcon ?? <ExpandMoreIcon />}>
                  {typeof item.title === 'string' ? (
                    <Typography variant='subtitle1' component='span'>
                      {item.title}
                    </Typography>
                  ) : (
                    item.title
                  )}
                </AccordionSummary>
                <AccordionDetails>{item.content}</AccordionDetails>
              </MuiAccordion>
            ))}
        </Box>
      </AccordionGroupContext.Provider>
    )
  }
)

Accordion.displayName = 'Accordion'

export default Accordion
