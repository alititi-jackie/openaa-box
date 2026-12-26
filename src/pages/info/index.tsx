import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import ToolBreadcrumb from '../../components/ToolBreadcrumb';
import about from '../../config/openaa-about.json';
import sites from '../../config/openaa-sites.json';

export default function InfoPage() {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage?.startsWith('zh');
  const brand = zh ? about.zh : about.en;
  const privacy = useLocation().pathname.replace(/\/+$/, '') === '/privacy';
  const title = privacy ? (zh ? '隐私政策' : 'Privacy policy') : (zh ? '关于本站' : 'About this site');
  return (
    <main className="oa-wrap-article">
      <ToolBreadcrumb items={[{ title: 'OpenAA Box', link: '/' }, { title }]} />
      <article className="oa-content">
        <h1>{title}</h1>
        {privacy ? (zh ? <>
          <p>本说明适用于 box.openaa.com。更新日期：2026年12月9日。</p>
          <h2>工具处理与文件</h2>
          <p>许多工具通过浏览器执行计算或文件处理。不同工具使用的技术和服务可能不同，不能保证所有工具完全离线。PDF 编辑器集成 SimplePDF；部分功能可能加载第三方资源或访问用户提供的网址。请勿将敏感文件或个人信息输入不信任的工具。</p>
          <h2>浏览器存储</h2>
          <p>语言、主题、收藏及用户分类偏好保存在浏览器本地存储中。清除本站浏览数据可以移除这些偏好。</p>
          <h2>网站访问与第三方服务</h2>
          <p>本站通过 GitHub Pages 提供服务，访问网站时托管服务及第三方资源提供方可能处理 IP 地址、浏览器信息等请求数据。访问外部链接或使用嵌入服务时，适用相应服务的隐私政策。</p>
          <h2>联系与反馈</h2>
          <p>反馈通过 OpenAA 的统一反馈页面提交。请勿在反馈中附上密码或敏感文件。如需咨询隐私问题，请使用下方链接。</p>
        </> : <>
          <p>This notice applies to box.openaa.com. Updated December 9, 2026.</p>
          <h2>Tool inputs and files</h2>
          <p>Many tools process calculations or files in your browser. Individual tools may use different technologies and services; not every tool is guaranteed to work entirely offline. The PDF editor integrates SimplePDF. Some features may load third-party resources or access URLs you provide. Avoid entering sensitive files or personal information into tools you do not trust.</p>
          <h2>Browser storage</h2>
          <p>Language, theme, bookmarks and user category preferences are stored locally in your browser. Clearing site data removes these preferences.</p>
          <h2>Hosting and third-party services</h2>
          <p>GitHub Pages hosts this site. Hosting and third-party resource providers may process request information such as IP addresses and browser details. External links and embedded services are subject to their own privacy policies.</p>
          <h2>Contact and feedback</h2>
          <p>Feedback is submitted through the shared OpenAA feedback page. Do not include passwords or sensitive files. Use the link below for privacy questions.</p>
        </>) : (zh ? <>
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
