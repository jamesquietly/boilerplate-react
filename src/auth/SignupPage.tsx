import Box from '@mui/material/Box';
import { Link as RouterLink } from 'react-router';
import Link from '@mui/material/Link';
import { annotationType, mono, rise, titleType, tokens } from '../theme';
import { SignupForm } from './components/SignupForm';

/** Corner marks, as on a plate that has to line up with the one beneath it. */
function RegistrationMarks() {
  const base = {
    position: 'absolute' as const,
    width: 14,
    height: 14,
    borderStyle: 'solid',
    borderColor: tokens.ruleLit,
    pointerEvents: 'none' as const,
  };
  return (
    <Box aria-hidden="true">
      <Box sx={{ ...base, top: -7, left: -7, borderWidth: '1px 0 0 1px' }} />
      <Box sx={{ ...base, top: -7, right: -7, borderWidth: '1px 1px 0 0' }} />
      <Box sx={{ ...base, bottom: -7, left: -7, borderWidth: '0 0 1px 1px' }} />
      <Box sx={{ ...base, bottom: -7, right: -7, borderWidth: '0 1px 1px 0' }} />
    </Box>
  );
}

export function SignupPage() {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        px: 3,
        py: 8,
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', maxWidth: 424 }}>
        <RegistrationMarks />

        <Box
          sx={{
            border: `1px solid ${tokens.rule}`,
            backgroundColor: tokens.panel,
            boxShadow: '0 32px 64px -24px rgba(0, 0, 0, 0.7)',
            animation: 'sheet-rise .6s ease-out both',
          }}
        >
          <Box sx={{ p: { xs: 3, sm: 4 } }}>
            <Box sx={{ ...rise(180) }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.25,
                  mb: 2.5,
                }}
              >
                <Box aria-hidden="true" sx={{ width: 8, height: 8, backgroundColor: tokens.ochre }} />
                <Box sx={{ ...annotationType, color: tokens.chalkDim }}>Acme</Box>
              </Box>
              <Box component="h1" sx={{ ...titleType, fontSize: 30, m: 0, color: tokens.chalk }}>
                Sign Up
              </Box>
            </Box>

            <Box sx={{ mt: 4 }}>
              <SignupForm />
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          mt: 4,
          fontFamily: mono,
          fontSize: 12,
          color: tokens.chalkDim,
          ...rise(620),
        }}
      >
        Have an account?{' '}
        <Link
          component={RouterLink}
          to="/"
          underline="none"
          sx={{
            color: tokens.chalk,
            borderBottom: `1px solid ${tokens.ruleLit}`,
            '&:hover': { color: tokens.ochre, borderBottomColor: tokens.ochre },
          }}
        >
          Login
        </Link>
      </Box>
    </Box>
  );
}
