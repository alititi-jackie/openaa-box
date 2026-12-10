import sites from '../config/openaa-sites.json';

export default function Footer() {
  return (
    <footer className="oa-footer" style={{ marginTop: 'auto' }}>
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
