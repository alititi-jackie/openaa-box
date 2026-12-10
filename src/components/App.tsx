import {
  BrowserRouter,
  useRoutes,
  useLocation,
  matchRoutes,
  type RouteObject
} from 'react-router-dom';
import routesConfig from '../config/routesConfig';
import Navbar from './Navbar';
import SiteNavProgress from './SiteNavProgress';
import Footer from './Footer';
import PageSeo from './PageSeo';
import { Suspense, useState, useEffect } from 'react';
import Loading from './Loading';
import { Box, CssBaseline, Theme, ThemeProvider } from '@mui/material';
import { CustomSnackBarProvider } from '../contexts/CustomSnackBarContext';
import { SnackbarProvider } from 'notistack';
import { tools } from '../tools';
import { getBoxLayout } from '../config/boxLayout';
import './index.css';
import { darkTheme, lightTheme } from '../config/muiConfig';

import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';
import { UserTypeFilterProvider } from 'providers/UserTypeFilterProvider';

export type Mode = 'dark' | 'light' | 'system';

const buildRoutes = (): RouteObject[] => {
  const all = [...routesConfig];
  tools.forEach((tool) => {
    all.push({ path: tool.path, element: tool.component() });
  });
  return all;
};

const AppRoutes = () => useRoutes(buildRoutes());

// Standalone 404 (openaa-ui 0.7.2): the catch-all route renders without the app shell.
const Shell = ({
  mode,
  onToggleMode
}: {
  mode: Mode;
  onToggleMode: () => void;
}) => {
  const location = useLocation();
  const matched = matchRoutes(buildRoutes(), location);
  const isNotFound =
    !matched || matched[matched.length - 1].route.path === '*';
  const pathname = location.pathname.replace(/\/+$/, '') || '/';
  const layout = getBoxLayout(pathname);
  return (
    <>
      {!isNotFound && <SiteNavProgress />}
      <Box
        className={isNotFound ? undefined : 'oa-box-shell'}
        data-layout={isNotFound ? undefined : layout}
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {!isNotFound && <Navbar mode={mode} onChangeMode={onToggleMode} />}
        <Suspense fallback={null}>
          <PageSeo />
        </Suspense>
        <Suspense fallback={<Loading />}>
          <AppRoutes />
        </Suspense>
        {!isNotFound && <Footer showAbout={pathname === '/'} />}
      </Box>
    </>
  );
};

function App() {
  const [mode, setMode] = useState<Mode>(
    () => (localStorage.getItem('theme') || 'system') as Mode
  );
  const [theme, setTheme] = useState<Theme>(() => getTheme(mode));
  useEffect(() => setTheme(getTheme(mode)), [mode]);
  useEffect(() => {
    document.documentElement.dataset.oaBoxMode = theme.palette.mode;
    return () => { delete document.documentElement.dataset.oaBoxMode; };
  }, [theme]);

  // Make sure to update the theme when the mode changes
  useEffect(() => {
    const systemDarkModeQuery = window.matchMedia(
      '(prefers-color-scheme: dark)'
    );
    const handleThemeChange = (e: MediaQueryListEvent) => {
      if (mode === 'system') setTheme(e.matches ? darkTheme : lightTheme);
    };
    systemDarkModeQuery.addEventListener('change', handleThemeChange);

    return () => {
      systemDarkModeQuery.removeEventListener('change', handleThemeChange);
    };
  }, [mode]);

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SnackbarProvider
          maxSnack={5}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right'
          }}
        >
          <CustomSnackBarProvider>
            <UserTypeFilterProvider>
              <BrowserRouter>
                <Shell
                  mode={mode}
                  onToggleMode={() => {
                    setMode((prev) => nextMode(prev));
                    localStorage.setItem('theme', nextMode(mode));
                  }}
                />
              </BrowserRouter>
            </UserTypeFilterProvider>
          </CustomSnackBarProvider>
        </SnackbarProvider>

      </ThemeProvider>
    </I18nextProvider>
  );
}

function getTheme(mode: Mode): Theme {
  switch (mode) {
    case 'dark':
      return darkTheme;
    case 'light':
      return lightTheme;
    default:
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? darkTheme
        : lightTheme;
  }
}

function nextMode(mode: Mode): Mode {
  return mode === 'light' ? 'dark' : mode === 'dark' ? 'system' : 'light';
}

export default App;
