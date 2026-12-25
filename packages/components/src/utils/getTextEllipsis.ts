export const getTextEllipsis = () => ({
  noWrap: true,
  sx: {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
})
