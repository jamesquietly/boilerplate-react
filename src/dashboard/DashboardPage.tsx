import Box from '@mui/material/Box';
import { rise, titleType, tokens } from '../theme';

export function DashboardPage() {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        py: 8,
      }}
    >
      <Box component="h1" sx={{ ...titleType, ...rise(180), fontSize: 30, m: 0, color: tokens.chalk }}>
        Dashboard
      </Box>
    </Box>
  );
}
