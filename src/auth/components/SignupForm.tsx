import { useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import { annotationType, mono, rise, tokens } from '../../theme';
import { Field } from '../../components/Field';
import useRegister from '../../user/hooks/useRegister';

export type AuthStatus = 'ready' | 'verifying' | 'error' | 'signed in';

const signupSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required('Enter your email address.')
    .matches(/^\S+@\S+\.\S+$/, 'Enter a complete email address, like you@company.com.'),
  password: yup.string().required('Enter your password.'),
  confirmPassword: yup
    .string()
    .required('Confirm your password.')
    .oneOf([yup.ref('password'), ''], 'Passwords must match.'),
});

export type SignupValues = yup.InferType<typeof signupSchema>;

/** A ruled baseline instead of a box — the dimension line off a drawing. */
const fieldSx = {
  width: '100%',
  px: 1.75,
  py: 1.5,
  backgroundColor: 'rgba(228, 235, 233, 0.025)',
  borderBottom: `1px solid ${tokens.ruleLit}`,
  transition: 'background-color .18s, border-color .18s, box-shadow .18s',
  '& .MuiInputBase-input': {
    p: 0,
    fontSize: 15,
    color: tokens.chalk,
    '&::placeholder': { color: tokens.placeholder, opacity: 1 },
  },
  '&:hover': { borderBottomColor: '#3B5359' },
  '&.Mui-focused': {
    backgroundColor: 'rgba(233, 167, 60, 0.05)',
    borderBottomColor: tokens.ochre,
    // Inset shadow thickens the rule without shifting the layout.
    boxShadow: `inset 0 -1px 0 ${tokens.ochre}`,
  },
  '&.Mui-error': { borderBottomColor: tokens.danger },
  '&.Mui-error.Mui-focused': {
    boxShadow: `inset 0 -1px 0 ${tokens.danger}`,
    backgroundColor: 'rgba(255, 138, 107, 0.05)',
  },
};

export function SignupForm() {
  const emailId = useId();
  const passwordId = useId();
  const confirmPasswordId = useId();

  const [revealed, setRevealed] = useState(false);
  const [revealConfirm, setRevealConfirm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { mutate: register } = useRegister(
    () => navigate('/dashboard'),
    (error) => {
      setFormError(error.message);
    }
  );

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(signupSchema),
    defaultValues: { email: '', password: '', confirmPassword: '' },
  });

  const onSubmit = async (values: SignupValues) => {
    setFormError(null);
    try {
      register({
        email: values.email,
        password: values.password,
      });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Something went wrong on our end. Try again in a moment.');
    }
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {formError ? (
        <Box
          role="alert"
          sx={{
            mb: 3,
            px: 2,
            py: 1.5,
            borderLeft: `2px solid ${tokens.danger}`,
            backgroundColor: 'rgba(255, 138, 107, 0.07)',
            fontFamily: mono,
            fontSize: 12,
            lineHeight: 1.5,
            color: tokens.danger,
          }}
        >
          {formError}
        </Box>
      ) : null}

      <Box sx={{ display: 'grid', gap: 3, ...rise(320) }}>
        <Field id={emailId} label="Email" error={errors.email?.message}>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <InputBase
                {...field}
                id={emailId}
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                error={Boolean(errors.email)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${emailId}-error` : undefined}
                sx={fieldSx}
              />
            )}
          />
        </Field>

        <Field id={passwordId} label="Password" error={errors.password?.message}>
          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <InputBase
                {...field}
                id={passwordId}
                type={revealed ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="••••••••"
                error={Boolean(errors.password)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? `${passwordId}-error` : undefined}
                sx={fieldSx}
                endAdornment={
                  <Button
                    type="button"
                    onClick={() => setRevealed((shown) => !shown)}
                    aria-pressed={revealed}
                    sx={{
                      ...annotationType,
                      minHeight: 0,
                      minWidth: 0,
                      p: 0.5,
                      ml: 1,
                      color: tokens.chalkDim,
                      '&:hover': {
                        color: tokens.chalk,
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    {revealed ? 'Hide' : 'Show'}
                  </Button>
                }
              />
            )}
          />
        </Field>

        <Field id={confirmPasswordId} label="Confirm password" error={errors.confirmPassword?.message}>
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <InputBase
                {...field}
                id={confirmPasswordId}
                type={revealConfirm ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="••••••••"
                error={Boolean(errors.confirmPassword)}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? `${confirmPasswordId}-error` : undefined}
                sx={fieldSx}
                endAdornment={
                  <Button
                    type="button"
                    onClick={() => setRevealConfirm((shown) => !shown)}
                    aria-pressed={revealConfirm}
                    sx={{
                      ...annotationType,
                      minHeight: 0,
                      minWidth: 0,
                      p: 0.5,
                      ml: 1,
                      color: tokens.chalkDim,
                      '&:hover': {
                        color: tokens.chalk,
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    {revealConfirm ? 'Hide' : 'Show'}
                  </Button>
                }
              />
            )}
          />
        </Field>
      </Box>

      <Box sx={{ mt: 4, display: 'grid', gap: 2, ...rise(420) }}>
        <Button type="submit" variant="contained" fullWidth disabled={isSubmitting}>
          {isSubmitting ? 'Signing up…' : 'Sign up'}
        </Button>
      </Box>
    </Box>
  );
}
