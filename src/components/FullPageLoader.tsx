import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'

/** Held while the session is still being resolved, so guards never flash a redirect. */
export function FullPageLoader() {
  return (
    <Box
      role="status"
      aria-label="Loading"
      sx={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        py: 8,
      }}
    >
      <CircularProgress color="primary" size={28} thickness={3} />
    </Box>
  )
}
