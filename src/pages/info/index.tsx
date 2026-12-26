import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import ToolBreadcrumb from '../../components/ToolBreadcrumb';
import policyData from '../../config/openaa-privacy.json';
import about from '../../config/openaa-about.json';
import sites from '../../config/openaa-sites.json';

export default function InfoPage() {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage?.startsWith('zh');
  const brand = zh ? about.zh : about.en;
  const copy = zh ? policyData.zh : policyData.en;
  const policy = copy.sites.box;
  const blocks: Record<string, {heading: string; paragraphs: string[]}> = copy.blocks;
  const privacy = useLocation().pathname.replace(/\/+$/, '') === '/privacy';
  const title = privacy ? (zh ? '隐私政策' : 'Privacy policy') : (zh ? '关于本站' : 'About this site');
  return (
    <main className="oa-wrap-article">
      <ToolBreadcrumb items={[{ title: 'OpenAA Box', link: '/' }, { title }]} />
      <article className="oa-content">
        <h1>{title}</h1>
        {privacy ? <>
          <p>{copy.updatedLabel}：<time dateTime={copy.updated}>{copy.updated}</time></p>
          <p>{policy.intro}</p>
          {policy.sections.map(id => <section key={id}><h2>{blocks[id].heading}</h2>{blocks[id].paragraphs.map(p => <p key={p}>{p}</p>)}</section>)}
          <p><a href="https://openaa.com/privacy">{copy.mainLabel}</a></p>
        </> : (zh ? <>
          <p>OpenAA Box 百宝箱是免费的多语言在线工具箱，提供图片、PDF、音视频、文本、格式转换和计算工具。</p>
          <h2>使用说明</h2>
          <p>在首页搜索工具或按分类浏览，选择需要的工具即可使用。可以收藏常用工具、切换语言和显示主题。</p>
          <h2>开源项目</h2>
          <p>本站基于 <a href="https://github.com/iib0011/omni-tools">OmniTools</a> 开源项目，采用 MIT 许可证，并保留原作者版权声明。<a href="/LICENSE.txt">查看许可证</a>。</p>
          <h2>Box 与 Tools 的区别</h2>
          <p>Box 是不限制地区的通用工具箱，<a href="https://tools.openaa.com/">Tools 工具库</a>主要面向美国华人的生活、工作和办事需求。多数工具在浏览器中处理，部分功能使用第三方服务，详见本站<Link to="/privacy/">隐私政策</Link>。</p>
        </> : <>
          <p>OpenAA Box is a free multilingual online toolbox for images, PDFs, audio, video, text, conversions and calculations.</p>
          <h2>Getting started</h2>
          <p>Search the home page or browse a category to find a tool. Bookmark frequently used tools and change language or display theme as needed.</p>
          <h2>Open-source project</h2>
          <p>This site is based on <a href="https://github.com/iib0011/omni-tools">OmniTools</a>, under the MIT license, with the original copyright notice retained. <a href="/LICENSE.txt">Read the license</a>.</p>
          <h2>Box and Tools</h2>
          <p>Box is a general-purpose toolbox for users in any region. <a href="https://tools.openaa.com/">OpenAA Tools</a> focuses on everyday life, work and errands in the United States. Many tools run in the browser, while some use third-party services; see our <Link to="/privacy/">privacy policy</Link>.</p>
        </>)}
        {!privacy && <section className="oa-about-openaa">
          <h2>{brand.heading}</h2>
          <p><strong>{brand.tagline}</strong></p>
          <p><a href={sites.find(site => site.id === 'main')?.url}>{brand.mainLabel}</a> {brand.intro}</p>
          {brand.paragraphs.map(p => <p key={p}>{p}</p>)}
          <h2>{brand.sitesHeading}</h2>
          <ul>{sites.map(site => <li key={site.id}><a href={site.url}>{zh ? site.label : site.labelEn}</a> — {zh ? site.description : site.descriptionEn}</li>)}</ul>
        </section>}
        <p><a href="https://go.openaa.com/feedback/?site=box">{zh ? '联系与反馈' : 'Contact and feedback'}</a></p>
        <p><Link to="/">{zh ? '返回首页' : 'Back to home'}</Link></p>
      </article>
    </main>
  );
}
