import type { ElementType, FC, MouseEvent, ReactNode, SVGProps, SyntheticEvent } from 'react'
import { forwardRef, useId, useImperativeHandle, useState } from 'react'

import type { IconButtonProps, MenuItemProps, PopoverProps, SvgIconProps, SxProps } from '@mui/material'
import {
  Divider,
  IconButton,
  MenuItem,
  Stack,
  SvgIcon,
  Typography,
  dividerClasses,
  menuItemClasses,
} from '@mui/material'

import Popover from './Popover'
import { OutlineChevronRight, OutlineMore } from './icons'

export interface ActionPopoverItemProps extends MenuItemProps {
  label: ReactNode
  icon?: ElementType
  endComponent?: ReactNode
  subActions?: ActionPopoverItemProps[]
}

export const ActionPopoverItem = ({
  label,
  icon,
  color,
  endComponent,
  onClick,
  subActions,
  divider,
  sx,
  ...others
}: ActionPopoverItemProps) => {
  const [subAnchorEl, setSubAnchorEl] = useState<HTMLElement | null>(null)
  const subPopoverId = useId()
  const handleSubClose = () => setSubAnchorEl(null)

  const handleItemClick = (event: MouseEvent<HTMLLIElement>) => {
    onClick?.(event)
    if (subActions) {
      setSubAnchorEl(event.currentTarget)
    }
  }

  return (
    <>
      <MenuItem
        onClick={handleItemClick}
        aria-haspopup={subActions ? 'menu' : undefined}
        aria-expanded={subActions ? Boolean(subAnchorEl) : undefined}
        sx={{
          ...sx,
          [`& + .${dividerClasses.root}`]: {
            my: 0.5,
          },
        }}
        {...others}
      >
        {icon && <SvgIcon component={icon} inheritViewBox sx={{ color: color || 'action.active', mr: 2 }} />}
        {typeof label === 'string' ? (
          <Typography variant='body2' color={color}>
            {label}
          </Typography>
        ) : (
          label
        )}
        {subActions && (
          <SvgIcon
            component={OutlineChevronRight}
            inheritViewBox
            sx={{ color: color || 'action.active', ml: 'auto' }}
          />
        )}
        {endComponent}
        {subActions && (
          <Popover
            anchorOrigin={{
              vertical: 'center',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left',
            }}
            id={subPopoverId}
            open={Boolean(subAnchorEl)}
            anchorEl={subAnchorEl}
            onClose={handleSubClose}
            onClick={(event: SyntheticEvent) => {
              event.stopPropagation()
            }}
            disabledArrow
            sx={{
              ml: 0,
              mt: 0.75,
              width: 'fit-content',
              minWidth: 141,
              borderRadius: 1.5,
              [`& .${menuItemClasses.root}`]: {
                borderRadius: 0.75,
                minHeight: 36,
              },
            }}
          >
            <Stack role='menu'>
              {subActions.map(({ label: subLabel, onClick: subOnClick, ...subOthers }, index) => {
                const handleSubActionClick = (event: MouseEvent<HTMLLIElement>) => {
                  handleSubClose()
                  subOnClick?.(event)
                }

                return (
                  <ActionPopoverItem
                    key={`${String(subLabel)}-${index}`}
                    onClick={handleSubActionClick}
                    label={subLabel}
                    {...subOthers}
                  />
                )
              })}
            </Stack>
          </Popover>
        )}
      </MenuItem>
      {divider && <Divider />}
    </>
  )
}

ActionPopoverItem.displayName = 'ActionPopoverItem'

export interface ActionIconButtonProps extends IconButtonProps {
  component: ElementType
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  svgIconProps?: SvgIconProps
}

export const ActionIconButton = forwardRef<HTMLButtonElement, ActionIconButtonProps>((props, ref) => {
  const { component, onClick, svgIconProps, sx, ...rest } = props

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    onClick?.(event)
  }

  return (
    <IconButton
      onClick={onClick ? handleClick : undefined}
      sx={{
        '&.Mui-disabled': {
          color: 'action.disabled',
        },
        ...sx,
      }}
      ref={ref}
      {...rest}
    >
      <SvgIcon
        component={component}
        inheritViewBox
        fontSize={svgIconProps?.fontSize ? svgIconProps.fontSize : 'small'}
        {...svgIconProps}
      />
    </IconButton>
  )
})

ActionIconButton.displayName = 'ActionIconButton'

export interface ActionPopoverProps extends Omit<PopoverProps, 'open'> {
  actions: ActionPopoverItemProps[]
  icon?: FC<SVGProps<SVGElement>>
  actionIcon?: Partial<ActionIconButtonProps>
  popoverSx?: SxProps
  svgIconProps?: SvgIconProps
}

export interface ActionPopoverHandle {
  isOpen: boolean
}

const ActionPopover = forwardRef<ActionPopoverHandle, ActionPopoverProps>((props, ref) => {
  const { icon = OutlineMore, actionIcon, actions, popoverSx = {}, svgIconProps } = props
  const popoverId = useId()
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
  const isOpen = Boolean(anchorEl)

  const handleClose = () => setAnchorEl(null)

  const handleOpen = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    setAnchorEl(event.currentTarget)
  }

  useImperativeHandle(
    ref,
    () => ({
      isOpen,
    }),
    [isOpen]
  )

  return (
    <>
      <ActionIconButton
        component={icon}
        aria-label='more'
        aria-haspopup='menu'
        aria-expanded={isOpen}
        aria-controls={isOpen ? popoverId : undefined}
        onClick={actionIcon?.disabled ? undefined : handleOpen}
        {...actionIcon}
        svgIconProps={svgIconProps}
      />
      <Popover
        id={popoverId}
        open={isOpen}
        anchorEl={anchorEl}
        onClose={handleClose}
        onClick={(event: SyntheticEvent) => {
          event.stopPropagation()
        }}
        disabledArrow
        sx={{
          ml: 0,
          mt: 0.75,
          width: 212,
          borderRadius: 1.5,
          [`& .${menuItemClasses.root}`]: {
            borderRadius: 0.75,
            minHeight: 36,
          },
          ...popoverSx,
        }}
      >
        <Stack role='menu'>
          {actions.map(({ label, onClick, ...others }, index) => {
            const handleClick = (event: MouseEvent<HTMLLIElement>) => {
              if (!others.subActions) {
                handleClose()
              }
              onClick?.(event)
            }

            return <ActionPopoverItem key={`${String(label)}-${index}`} onClick={handleClick} label={label} {...others} />
          })}
        </Stack>
      </Popover>
    </>
  )
})

ActionPopover.displayName = 'ActionPopover'

export default ActionPopover
