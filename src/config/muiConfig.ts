import { createTheme, ThemeOptions } from '@mui/material';

const sharedThemeOptions: ThemeOptions = {
  typography: {
    fontFamily: 'var(--oa-font)',
    button: {
      textTransform: 'none',
      fontWeight: 800
    }
  },
  zIndex: { snackbar: 100000 }
};
export const lightTheme = createTheme({
  ...sharedThemeOptions,
  palette: {
    primary: { main: '#1a73e8' },
    divider: '#d5dce6',
    background: {
      default: '#fdfefe',
      hover: '#FAFAFD',
      lightSecondary: '#EBF5FF',
      darkSecondary: '#5581b5'
    }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12 },
        sizeMedium: { minHeight: 44 },
        contained: { color: '#ffffff', backgroundColor: 'var(--oa-brand)' }
      }
    }
  }
});

export const darkTheme = createTheme({
  ...sharedThemeOptions,
  palette: {
    mode: 'dark',
    background: {
      default: '#1C1F20',
      paper: '#181a1b',
      hover: '#1a1c1d',
      lightSecondary: '#1E2021',
      darkSecondary: '#3C5F8A'
    },
    text: { primary: '#ffffff' }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 12 },
        sizeMedium: { minHeight: 44 },
        contained: { color: '#ffffff', backgroundColor: '#145ea8' }
      }
    }
  }
});
