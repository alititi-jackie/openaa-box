import { Menu, MenuItem } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import LanguageIcon from '@mui/icons-material/Language';
import sites from '../../config/openaa-sites.json';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import type { Mode } from '../App';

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
  const share = async () => {
    const ui = (window as Window & { OpenAAUI?: { share?: (data: ShareData, notify: (ok: boolean) => void) => Promise<void>; toast?: (message: string) => void } }).OpenAAUI;
    const data = { title: document.title, url: window.location.href };
    if (ui?.share) await ui.share(data, ok => ui.toast?.(ok ? (i18n.resolvedLanguage === 'zh' ? '链接已复制' : 'Link copied') : (i18n.resolvedLanguage === 'zh' ? '复制失败' : 'Could not copy link')));
    else {
      try {
        if (navigator.share) { await navigator.share(data); return; }
        await navigator.clipboard.writeText(data.url);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        window.prompt('URL', data.url);
      }
    }
  };
  return (
    <header className="oa-header oa-box-header">
      <div className="oa-header-inner">
        <Link to="/" className="oa-brand">
          <img src="/openaa-logo.png" alt="OpenAA" />
          <span className="oa-brand-word"><b>OpenAA Box</b></span>
        </Link>
        <div className="oa-actions">
          <button type="button" className="oa-icon" onClick={e=>setLanguageAnchor(e.currentTarget)} aria-label="Language / 语言"><LanguageIcon fontSize="small"/></button>
          <Menu anchorEl={languageAnchor} open={Boolean(languageAnchor)} onClose={()=>setLanguageAnchor(null)}>
            {languages.map(([code,label])=><MenuItem key={code} selected={i18n.resolvedLanguage===code} onClick={()=>{void i18n.changeLanguage(code);setLanguageAnchor(null);}}>{label}</MenuItem>)}
          </Menu>
          <button type="button" className="oa-icon" onClick={onChangeMode} aria-label="Change color theme" title={mode}>{mode==='dark'?<DarkModeIcon fontSize="small"/>:<LightModeIcon fontSize="small"/>}</button>
          <button type="button"
            className="oa-icon"
            onClick={(event) => setSitesAnchor(event.currentTarget)}
            aria-label="OpenAA sites"
            title="OpenAA sites"
            aria-haspopup="true"
            aria-expanded={sitesOpen}
            aria-controls={sitesOpen ? 'sites-menu' : undefined}
          >
            <img src="/openaa-ui/icons/grid.svg" width="21" height="21" alt="" />
          </button>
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
          <button type="button" className="oa-icon" onClick={()=>void share()} aria-label="Share"><img src="/openaa-ui/icons/share.svg" width="21" height="21" alt=""/></button>
        </div>
      </div>
    </header>
  );
}
