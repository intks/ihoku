import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

interface ComponentPreviewProps {
  children: ReactNode
  title?: string
}

const ComponentPreview = ({ children, title }: ComponentPreviewProps) => {
  return (
    <Box
      sx={{
        my: 3,
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.primary',
        fontFamily: (theme) => theme.typography.fontFamily,
      }}
    >
      {title ? (
        <Typography variant='subtitle2' sx={{ mb: 2, color: 'text.secondary' }}>
          {title}
        </Typography>
      ) : null}
      {children}
    </Box>
  )
}

export default ComponentPreview
