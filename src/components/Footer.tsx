import { useTranslation } from 'react-i18next';
import sites from '../config/openaa-sites.json';

export default function Footer({ showAbout = false }: { showAbout?: boolean }) {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage?.startsWith('zh');
  return (
    <footer className="oa-footer oa-box-footer">
      {showAbout && (
        <section className="oa-box-about" aria-labelledby="box-about-title">
          <h2 id="box-about-title">{zh ? '关于 OpenAA Box 百宝箱' : 'About OpenAA Box'}</h2>
          <p>{zh ? '免费的在线工具箱与实用工具库，提供图片、PDF、音视频、文本、格式转换和计算工具。' : 'Free online toolbox for images, PDFs, audio, video, text, conversions and calculations.'}</p>
          <a href="https://tools.openaa.com/">{zh ? 'OpenAA 生活工具库 — 美国华人实用生活工具' : 'OpenAA Tools — US everyday life utilities'}</a>
        </section>
      )}
      <div className="oa-footer-row">
        {sites.map(({ id, label, url }) => (
          <a key={id} href={url} target={id === 'box' ? undefined : '_blank'}
            aria-current={id === 'box' ? 'page' : undefined} rel="noopener noreferrer">
            {label}
          </a>
        ))}
      </div>
      <p className="oa-footer-copy">© {new Date().getFullYear()} OpenAA Box</p>
    </footer>
  );
}
