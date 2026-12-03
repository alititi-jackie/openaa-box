import { AppBar, Toolbar, Stack, Select, Menu, MenuItem, IconButton, Typography } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import GridViewIcon from '@mui/icons-material/GridView';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Mode } from '../App';

const languages = [
  ['en', 'English'], ['zh', '中文'], ['es', 'Español'], ['fr', 'Français'],
  ['de', 'Deutsch'], ['pt', 'Português'], ['ja', '日本語'], ['hi', 'हिंदी'],
  ['nl', 'Nederlands'], ['ru', 'Русский'], ['uk', 'Українська']
];

const familySites = [
  ['OpenAA', 'https://openaa.com/'],
  ['Go导航', 'https://go.openaa.com/'],
  ['EN英语', 'https://en.openaa.com/'],
  ['DMV题库', 'https://dmv.openaa.com/'],
  ['Tools工具', 'https://tools.openaa.com/'],
  ['Number手机靓号', 'https://number.openaa.com/']
] as const;

export default function Navbar({ mode, onChangeMode }: { mode: Mode; onChangeMode: () => void }) {
  const { i18n } = useTranslation();
  const [sitesAnchor, setSitesAnchor] = useState<null | HTMLElement>(null);
  const sitesOpen = Boolean(sitesAnchor);
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ width: '100%', maxWidth: 1440, mx: 'auto', justifyContent: 'space-between', gap: 1 }}>
        <Stack component={Link} to="/" direction="row" spacing={1} alignItems="center" sx={{ textDecoration: 'none', color: 'text.primary', flexShrink: 0 }}>
          <img src="/favicon/apple-touch-icon.png" width="36" height="36" alt="" style={{ borderRadius: 10 }} />
          <Typography component="span" sx={{ fontSize: { xs: 23, sm: 28 }, fontWeight: 700 }}>OpenAA Tool</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={0.5} sx={{ flexShrink: 0 }}>
          <IconButton
            onClick={(event) => setSitesAnchor(event.currentTarget)}
            aria-label="OpenAA sites"
            title="OpenAA sites"
            aria-haspopup="true"
            aria-expanded={sitesOpen}
            aria-controls={sitesOpen ? 'sites-menu' : undefined}
            sx={{
              borderRadius: 2,
              color: 'text.primary',
              width: 40,
              height: 40,
              flexShrink: 0
            }}
          >
            <GridViewIcon fontSize="small" />
          </IconButton>
          <Menu
            id="sites-menu"
            anchorEl={sitesAnchor}
            open={sitesOpen}
            onClose={() => setSitesAnchor(null)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            MenuListProps={{ sx: { p: 0 } }}
            PaperProps={{
              sx: {
                width: 136,
                mt: '6px',
                p: '6px',
                borderRadius: '12px',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: '0 4px 14px rgba(32,33,36,.12)'
              }
            }}
          >
            {familySites.map(([label, href]) => (
              <MenuItem
                key={href}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSitesAnchor(null)}
                sx={{
                  minHeight: 38,
                  fontSize: 13,
                  borderRadius: '8px',
                  color: 'text.primary',
                  px: '10px',
                  whiteSpace: 'nowrap'
                }}
              >
                {label}
              </MenuItem>
            ))}
          </Menu>
          <Select size="small" value={i18n.resolvedLanguage || 'en'} inputProps={{ 'aria-label': 'Language / 语言' }}
            onChange={(event) => { void i18n.changeLanguage(event.target.value); }}
            sx={{ minWidth: { xs: 98, sm: 120 }, '& fieldset': { border: 0 } }}>
            {languages.map(([code, label]) => <MenuItem key={code} value={code}>{label}</MenuItem>)}
          </Select>
          <IconButton onClick={onChangeMode} aria-label="Change color theme" title={mode}>
            {mode === 'dark' ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
