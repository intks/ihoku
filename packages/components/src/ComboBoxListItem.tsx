import type { ReactNode } from 'react';
import { forwardRef } from 'react';

import type { StackProps, TypographyProps, ListItemProps } from '@mui/material';
import {
  Box,
  ListItem as MuiListItem,
  Stack,
  SvgIcon,
  Typography,
  listItemClasses,
} from '@mui/material';

import { getTextEllipsis } from './utils/getTextEllipsis';

export const ComboBoxListItemStack = ({ children, ...others }: { children: ReactNode } & StackProps) => {
  return (
    <Stack direction="row" alignItems="center" mr={1} overflow="hidden" {...others}>
      {children}
    </Stack>
  );
};

const UncheckedBoxIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" aria-hidden>
    <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
  </svg>
);

const CheckedBoxIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" aria-hidden>
    <path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

export const ComboBoxListItemCheckBox = ({ checked }: { checked: boolean }) => {
  return (
    <Box
      aria-hidden
      sx={{
        mr: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: checked ? 'primary.main' : 'action.active',
        flexShrink: 0,
      }}
    >
      <SvgIcon component={checked ? CheckedBoxIcon : UncheckedBoxIcon} />
    </Box>
  );
};

export const ComboBoxListItemLabel = ({ label, ...others }: { label: string } & TypographyProps) => {
  return (
    <Typography variant="body2" {...getTextEllipsis()} {...others}>
      {label}
    </Typography>
  );
};

type ComboBoxListItemProps = {
  children: ReactNode;
} & ListItemProps;

const ComboBoxListItem = forwardRef<HTMLLIElement, ComboBoxListItemProps>((props, ref) => {
  const { children, sx } = props;
  return (
    <MuiListItem
      {...props}
      sx={{
        [`&.${listItemClasses.root}`]: {
          py: 1,
          pr: 2,
          pl: 1,
        },
        ...sx,
      }}
      ref={ref}
    >
      {children}
    </MuiListItem>
  );
});
ComboBoxListItem.displayName = 'ComboBoxListItem';

export default ComboBoxListItem;
