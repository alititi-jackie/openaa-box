import { Link } from 'react-router-dom';

const css = `
html,body{background:#fff !important}
.oa-floating-navigation{display:none !important}
.oa-404{max-width:640px;margin:0 auto;padding:64px 20px 56px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei","Segoe UI",sans-serif}
.oa-404-brand{display:inline-flex;align-items:center;gap:14px;text-decoration:none;color:#111827}
.oa-404-brand img{width:clamp(56px,5vw,72px);height:clamp(56px,5vw,72px);border-radius:50%;display:block}
.oa-404-word{font-family:"Playfair Display",Georgia,"Times New Roman","Songti SC",serif;font-size:clamp(50px,5vw,72px);font-weight:700;letter-spacing:-.03em;line-height:1;color:#202124}
.oa-404-word em{font-style:normal;color:#1769ff}
.oa-404-brand:hover{opacity:.85}
.oa-404-tagline{margin:14px 0 0;font-size:15px;color:#70757a;font-family:"Songti SC","STSong","SimSun",serif}
.oa-404-code{margin:48px 0 0;font-size:64px;line-height:1;font-weight:800;color:#1a73e8}
.oa-404-msg{margin:16px 0 0;font-size:16px;line-height:1.6;color:#4b5563}
.oa-404-actions{margin-top:32px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.oa-404-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 28px;border:1px solid #dfe1e5;border-radius:999px;background:#fff;color:#1f2937;font-size:15px;font-weight:600;line-height:1.3;text-decoration:none;cursor:pointer;font-family:inherit}
.oa-404-btn:hover{border-color:#94a3b8}
.oa-404-btn-pri{background:#1a73e8;border-color:#1a73e8;color:#fff}
.oa-404-btn-pri:hover{background:#1765cc;border-color:#1765cc}
@media(max-width:480px){.oa-404{padding:48px 16px 40px}.oa-404-code{font-size:56px}}
`;

export default function NotFound() {
  return (
    <main className="oa-404">
      <style>{css}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap"
        rel="stylesheet"
      />
      <a
        className="oa-404-brand"
        href="https://openaa.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="/openaa-logo.png" alt="OpenAA" />
        <span className="oa-404-word">
          <em>Open</em>AA
        </span>
      </a>
      <p className="oa-404-tagline">生活在美国，发现更多精彩</p>
      <p className="oa-404-code">404</p>
      <p className="oa-404-msg">这个页面找不到了，可能已被移动或删除。</p>
      <div className="oa-404-actions">
        <Link className="oa-404-btn oa-404-btn-pri" to="/">
          回首页
        </Link>
        <a
          className="oa-404-btn"
          href="https://go.openaa.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GO 首页
        </a>
        <a
          className="oa-404-btn"
          href="https://openaa.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenAA 主站
        </a>
      </div>
    </main>
  );
}
