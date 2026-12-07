import { AppBar, Toolbar, Stack, Menu, MenuItem, IconButton, Typography } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LanguageIcon from '@mui/icons-material/Language';
import sites from '../../config/openaa-sites.json';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Mode } from '../App';

const languages = [
  ['en', 'English'], ['zh', '中文'], ['es', 'Español'], ['fr', 'Français'],
  ['de', 'Deutsch'], ['pt', 'Português'], ['ja', '日本語'], ['hi', 'हिंदी'],
  ['nl', 'Nederlands'], ['ru', 'Русский'], ['uk', 'Українська']
];



export default function Navbar({ mode, onChangeMode }: { mode: Mode; onChangeMode: () => void }) {
  const { i18n } = useTranslation();
  const [sitesAnchor, setSitesAnchor] = useState<null | HTMLElement>(null);
  const sitesOpen = Boolean(sitesAnchor);
  const [languageAnchor,setLanguageAnchor] = useState<HTMLElement|null>(null);
  const share = async () => { const url=window.location.href; if(navigator.share){try{await navigator.share({title:document.title,url});return;}catch(e){if(e instanceof Error && e.name==='AbortError')return;}} try{await navigator.clipboard.writeText(url);}catch{window.prompt('URL',url);} };
  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ top: 0, flexShrink: 0, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ width: '100%', maxWidth: 1440, mx: 'auto', justifyContent: 'space-between', gap: 1 }}>
        <Stack component={Link} to="/" direction="row" spacing={1} alignItems="center" sx={{ textDecoration: 'none', color: 'text.primary', flexShrink: 0 }}>
          <img src="/openaa-logo.png" width="32" height="32" alt="OpenAA" style={{ borderRadius: '50%' }} />
          <Typography component="span" sx={{ fontSize: { xs: 16, sm: 19 }, fontWeight: 700 }}>OpenAA Box</Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={0.25} sx={{ flexShrink: 0 }}>
          <IconButton className="oa-icon" onClick={e=>setLanguageAnchor(e.currentTarget)} aria-label="Language / 语言"><LanguageIcon fontSize="small"/></IconButton>
          <Menu anchorEl={languageAnchor} open={Boolean(languageAnchor)} onClose={()=>setLanguageAnchor(null)}>
            {languages.map(([code,label])=><MenuItem key={code} selected={i18n.resolvedLanguage===code} onClick={()=>{void i18n.changeLanguage(code);setLanguageAnchor(null);}}>{label}</MenuItem>)}
          </Menu>
          <IconButton className="oa-icon" onClick={onChangeMode} aria-label="Change color theme" title={mode}>{mode==='dark'?<DarkModeIcon fontSize="small"/>:<LightModeIcon fontSize="small"/>}</IconButton>
          <IconButton
            className="oa-icon"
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
            <img src="/openaa-ui/icons/grid.svg" width="21" height="21" alt="" />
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
            {sites.map(({id,label,url:href}) => (
              <MenuItem
                key={href}
                component="a"
                href={href}
                target={id==="box"?undefined:"_blank"}
                aria-current={id==="box"?"page":undefined}
                rel="noopener noreferrer"
                onClick={() => setSitesAnchor(null)}
                sx={{
                  fontWeight: id==="box"?700:400,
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
          <IconButton className="oa-icon" onClick={()=>void share()} aria-label="Share"><img src="/openaa-ui/icons/share.svg" width="21" height="21" alt=""/></IconButton>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
