import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import sites from '../config/openaa-sites.json';

const standalone = () => window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

export default function Footer() {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage?.startsWith('zh');
  const [installed, setInstalled] = useState(standalone);
  useEffect(() => {
    const mode = window.matchMedia('(display-mode: standalone)');
    const update = () => setInstalled(standalone());
    const onInstalled = () => setInstalled(true);
    mode.addEventListener('change', update);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      mode.removeEventListener('change', update);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  return (
    <footer className="oa-footer">
      <div className="oa-footer-row">
        <Link to="/about/">{zh ? '关于本站' : 'About'}</Link>
        <Link to="/privacy/">{zh ? '隐私政策' : 'Privacy policy'}</Link>
        <a href="https://go.openaa.com/feedback/?site=other" target="_blank" rel="noopener noreferrer">{zh ? '联系与反馈' : 'Contact & feedback'}</a>
        <button type="button" data-install hidden={installed}>{zh ? '添加到桌面' : 'Add to home screen'}</button>
      </div>
      <div className="oa-footer-row">
        {sites.map(({ id, label, url }) => (
          <a key={id} href={url} target={id === 'box' ? undefined : '_blank'}
            aria-current={id === 'box' ? 'page' : undefined} rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </div>
      <p className="oa-footer-copy">© {new Date().getFullYear()} OpenAA · {zh ? 'Box百宝箱 · 免费在线工具箱与实用工具库' : 'Box · Free online tools'}</p>
    </footer>
  );
}
