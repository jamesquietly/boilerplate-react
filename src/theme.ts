import { createTheme } from '@mui/material/styles'

/**
 * Drafting-sheet tokens. The ground is a teal-biased ink rather than a neutral
 * black, so the warm ochre accent reads as pencil on a technical drawing.
 */
export const tokens = {
  ink: '#0B1214',
  panel: '#101A1D',
  rule: '#1D2B2F',
  ruleLit: '#2A3D42',
  chalk: '#E4EBE9',
  chalkDim: '#8A9B9E',
  placeholder: '#556A6E',
  ochre: '#E9A73C',
  ochreDim: 'rgba(233, 167, 60, 0.5)',
  danger: '#FF8A6B',
} as const

export const display = "'Archivo', system-ui, -apple-system, sans-serif"
export const mono = "'IBM Plex Mono', ui-monospace, Consolas, monospace"

/** Expanded uppercase Archivo — the sheet title voice. Used sparingly. */
export const titleType = {
  fontFamily: display,
  fontWeight: 600,
  fontVariationSettings: "'wdth' 118, 'wght' 600",
  textTransform: 'uppercase' as const,
  letterSpacing: '0.055em',
  lineHeight: 1,
}

/** Mono caps — every label, annotation and title-block cell on the sheet. */
export const annotationType = {
  fontFamily: mono,
  fontWeight: 500,
  fontSize: 10,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.16em',
}

/** Page-load stagger. Neutralised wholesale by the reduced-motion rule in index.css. */
export const rise = (delay: number) => ({
  animation: 'sheet-rise .55s cubic-bezier(.2, .7, .3, 1) both',
  animationDelay: `${delay}ms`,
})

export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: tokens.ink, paper: tokens.panel },
    text: { primary: tokens.chalk, secondary: tokens.chalkDim },
    primary: { main: tokens.ochre, contrastText: tokens.ink },
    error: { main: tokens.danger },
    divider: tokens.rule,
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: display,
    body1: { fontSize: 15, lineHeight: 1.5 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: {
          ...titleType,
          fontSize: 12,
          letterSpacing: '0.12em',
          minHeight: 48,
          borderRadius: 0,
          transition: 'background-color .18s, border-color .18s, color .18s',
          '&:focus-visible': {
            outline: `2px solid ${tokens.ochre}`,
            outlineOffset: 2,
          },
        },
        contained: {
          backgroundColor: tokens.ochre,
          color: tokens.ink,
          '&:hover': { backgroundColor: '#F5B653' },
        },
        outlined: {
          borderColor: tokens.ruleLit,
          color: tokens.chalk,
          '&:hover': {
            borderColor: tokens.chalkDim,
            backgroundColor: 'rgba(228, 235, 233, 0.03)',
          },
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          '&:focus-visible': {
            outline: `2px solid ${tokens.ochre}`,
            outlineOffset: 2,
          },
        },
      },
    },
  },
})
