import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import { annotationType, mono, tokens } from '../theme'

interface FieldProps {
  id: string
  label: string
  error?: string
  action?: ReactNode
  children: ReactNode
}

export function Field({ id, label, error, action, children }: FieldProps) {
  return (
    <Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 2,
          mb: 1,
        }}
      >
        <Box
          component="label"
          htmlFor={id}
          sx={{ ...annotationType, color: tokens.chalkDim }}
        >
          {label}
        </Box>
        {action}
      </Box>
      {children}
      {error ? (
        <Box
          id={`${id}-error`}
          sx={{
            mt: 1,
            fontFamily: mono,
            fontSize: 11,
            lineHeight: 1.45,
            color: tokens.danger,
          }}
        >
          {error}
        </Box>
      ) : null}
    </Box>
  )
}