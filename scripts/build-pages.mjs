import { infoPages } from '../src/config/infoPages.mjs';
import { createSeo } from '../src/config/seo.mjs';
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

// Follow the real tool registry, so unregistered upstream tools are not published.
const visited = new Set();
const routes = new Map();
const categories = new Set();
const translations = JSON.parse(
  await readFile('public/locales/en/translation.json', 'utf8')
);
async function translate(key, language = 'en') {
  const [ns, path] = key.split(':');
  const locale = JSON.parse(
    await readFile(`public/locales/${language}/${ns}.json`, 'utf8')
  );
  const text = path.split('.').reduce((value, part) => value?.[part], locale);
  if (typeof text !== 'string' || !text.trim())
    throw new Error(`Missing English metadata: ${key}`);
  return text;
}
const escape = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
async function visit(file, inheritedCategory = null, prefix = '') {
  if (visited.has(file)) return;
  visited.add(file);
  const source = await readFile(file, 'utf8');
  if (file.endsWith('/generic-calc/meta.ts')) {
    await visit(
      resolve(dirname(file), 'data/index.ts'),
      'number',
      'generic-calc/'
    );
    return;
  }
  const category =
    source.match(/defineTool\(\s*['"]([^'"]+)['"]/) ||
    (inheritedCategory && /\bpath:/.test(source)
      ? [null, inheritedCategory]
      : null);
  if (category) {
    const slug = source.match(/\bpath:\s*['"]([^'"]+)['"]/);
    const name = source.match(/\bname:\s*['"]([^'"]+)['"]/);
    if (!slug || !name) throw new Error(`Cannot read tool metadata: ${file}`);
    const title = await translate(name[1]);
    const descriptionKey = source.match(/\bdescription:\s*['"]([^'"]+)['"]/);
    if (!descriptionKey) throw new Error(`Missing description: ${file}`);
    const description = await translate(descriptionKey[1]);
    const zhName = await translate(name[1], 'zh').catch(() => title);
    const zhDescription = await translate(descriptionKey[1], 'zh').catch(() => description);
    const path = `${category[1]}/${prefix}${slug[1]}`;
    if (routes.has(path)) throw new Error(`Duplicate route: ${path}`);
    routes.set(path, {
      name: title,
      description,
      zhName, zhDescription,
      kind: 'tool',
      category: {
        name: translations.categories[category[1]].title,
        path: `categories/${category[1]}`
      }
    });
    categories.add(category[1]);
    return;
  }
  for (const match of source.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    const spec = match[1];
    if (!spec.startsWith('.') && !spec.startsWith('pages/')) continue;
    const base = spec.startsWith('.')
      ? resolve(dirname(file), spec)
      : resolve('src', spec);
    for (const candidate of [
      `${base}.ts`,
      `${base}.tsx`,
      `${base}/index.ts`,
      `${base}/index.tsx`
    ]) {
      if (
        await stat(candidate)
          .then((s) => s.isFile())
          .catch(() => false)
      ) {
        await visit(candidate, inheritedCategory, prefix);
        break;
      }
    }
  }
}
await visit(resolve('src/tools/index.ts'));
for (const category of categories)
  routes.set(`categories/${category}`, {
    name: translations.categories[category].title,
    description: translations.categories[category].description,
    kind: 'category'
  });
if (routes.size < 50) throw new Error('Tool registry unexpectedly small');
const zh = JSON.parse(await readFile('public/locales/zh/translation.json', 'utf8'));
for (const category of categories) {
  const data = routes.get(`categories/${category}`);
  data.zhName = zh.categories[category]?.title || data.name;
  data.zhDescription = zh.categories[category]?.description || data.description;
}
for (const [path, data] of Object.entries(infoPages)) routes.set(path, data);
const shell = await readFile('dist/index.html', 'utf8');
const privacy = JSON.parse(await readFile('src/config/openaa-privacy.json', 'utf8'));
function privacySection(lang) {
  const copy = privacy[lang], site = copy.sites.box;
  return '<section lang="'+lang+'"><h2>'+escape(copy.title)+'</h2><p>'+escape(copy.updatedLabel)+'：<time datetime="'+escape(copy.updated)+'">'+escape(copy.updated)+'</time></p><p>'+escape(site.intro)+'</p>'+site.sections.map(id=>{const b=copy.blocks[id];return '<h3>'+escape(b.heading)+'</h3>'+b.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('');}).join('')+'<p><a href="https://go.openaa.com/feedback/?site=box">'+escape(copy.feedbackLabel)+'</a> · <a href="https://openaa.com/privacy">'+escape(copy.mainLabel)+'</a></p></section>';
}
const about = JSON.parse(await readFile('src/config/openaa-about.json', 'utf8'));
const family = JSON.parse(await readFile('src/config/openaa-sites.json', 'utf8'));
function aboutSection(lang) {
  const a = about[lang];
  const main = family.find(site => site.id === 'main');
  return '<section class="oa-about-openaa" lang="'+lang+'"><h2>'+escape(a.heading)+'</h2><p><strong>'+escape(a.tagline)+'</strong></p><p><a href="'+escape(main.url)+'">'+escape(a.mainLabel)+'</a> '+escape(a.intro)+'</p>'+a.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('')+'<h2>'+escape(a.sitesHeading)+'</h2><ul>'+family.map(site=>'<li><a href="'+escape(site.url)+'">'+escape(lang==='zh'?site.label:site.labelEn)+'</a> — '+escape(lang==='zh'?site.description:site.descriptionEn)+'</li>').join('')+'</ul></section>';
}
function renderHead(seo, noindex = false) {
  const marker = 'data-react-helmet="true"';
  const meta = (key, value, property = false) =>
    `<meta ${marker} ${
      property ? 'property' : 'name'
    }="${key}" content="${escape(value)}" />`;
  if (noindex)
    return `<title ${marker}>Page not found - OpenAA Box</title>${meta(
      'robots',
      'noindex,follow'
    )}${meta('description', 'The requested OpenAA Box page could not be found.')}`;
  return [
    `<title ${marker}>${escape(seo.title)}</title>`,
    meta('description', seo.description),
    meta('robots', 'index,follow'),
    `<link ${marker} rel="canonical" href="${escape(seo.url)}" />`,
    meta('og:type', 'website', true),
    meta('og:site_name', 'OpenAA Box', true),
    meta('og:title', seo.title, true),
    meta('og:description', seo.description, true),
    meta('og:url', seo.url, true),
    meta('og:image', seo.image, true),
    meta('og:image:alt', 'OpenAA Box', true),
    meta('twitter:card', 'summary'),
    meta('twitter:title', seo.title),
    meta('twitter:description', seo.description),
    meta('twitter:image', seo.image),
    `<script ${marker} type="application/ld+json">${JSON.stringify(
      seo.jsonLd
    ).replace(/</g, '\\u003c')}</script>`
  ].join('\n');
}
function renderBody(path = '', data = null) {
  const links = [...routes.entries()].filter(([key, value]) =>
    !data ? value.kind === 'category' : data.kind === 'category' ? value.category?.path === path : value.kind === 'tool' && value.category?.path === data.category?.path && key !== path
  );
  if (path === 'privacy') return '<main><h1>隐私政策 / Privacy policy</h1>'+privacySection('zh')+privacySection('en')+'</main>';
  if (path === 'about') return '<main><h1>'+escape(data.zhName)+' / '+escape(data.name)+'</h1><p>'+escape(data.zhDescription)+'</p><p lang="en">'+escape(data.description)+'</p>'+aboutSection('zh')+aboutSection('en')+'<p><a href="https://go.openaa.com/feedback/?site=box">联系与反馈 / Contact &amp; feedback</a></p></main>';
  const heading = data ? data.name : 'OpenAA Box 百宝箱';
  const description = data ? data.description : '免费在线工具箱与实用工具库，提供图片、PDF、音视频、文本、格式转换和计算工具。';
  const chinese = data && data.zhName !== data.name ? '<section lang="zh"><h2>'+escape(data.zhName)+'</h2><p>'+escape(data.zhDescription)+'</p></section>' : '';
  return '<main><h1>'+escape(heading)+'</h1><p>'+escape(description)+'</p>'+chinese+'<nav aria-label="Related tools"><ul>'+links.map(([key,value])=>'<li><a href="/'+escape(key)+'/">'+escape(value.name)+(value.zhName && value.zhName!==value.name?' <span lang="zh">'+escape(value.zhName)+'</span>':'')+'</a></li>').join('')+'</ul></nav><p><a href="https://tools.openaa.com/">OpenAA 生活工具库 / US life tools</a></p></main>';
}
const withBody = (html, path, data) => html.replace('<div id="root">', '<div id="root">'+renderBody(path,data));
const homeSeo = createSeo({ description: translations.hero.description });
await writeFile(
  'dist/index.html',
  withBody(shell.replace('</head>', `${renderHead(homeSeo)}\n</head>`))
);
for (const [path, data] of routes) {
  const directory = `dist/${path}`;
  await mkdir(directory, { recursive: true });
  const seo = createSeo({ path, ...data });
  const html = withBody(shell.replace('</head>', `${renderHead(seo)}\n</head>`), path, data);
  await writeFile(`${directory}/index.html`, html);
}
await writeFile(
  'dist/404.html',
  shell.replace('</head>', `${renderHead(null, true)}\n</head>`)
);
await writeFile('dist/.nojekyll', '');
const urls = [
  'https://box.openaa.com/',
  ...[...routes.keys()].map((path) => `https://box.openaa.com/${path}/`)
];
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `<url><loc>${escape(url)}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
await writeFile(
  'dist/release.json',
  JSON.stringify({
    brand: 'OpenAA Box',
    commit: process.env.GITHUB_SHA || 'local',
    tools: [...routes.values()].filter(data => data.kind === 'tool').length
  })
);
console.log(
  `Generated ${[...routes.values()].filter(data => data.kind === 'tool').length} tool routes and ${
    categories.size
  } category routes with OpenAA Box SEO.`
);
