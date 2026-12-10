export const SITE_URL = 'https://box.openaa.com';
export const HOME_TITLE = 'OpenAA Box 百宝箱 - 免费在线工具箱与实用工具库 | Free Online Tools';
export const HOME_DESCRIPTION =
  'OpenAA Box 百宝箱是免费的在线工具箱，提供图片处理、PDF、视频音频、文本、格式转换和计算工具。Free online tools for everyday tasks.';

/** @param {{path?: string, name?: string, description?: string, kind?: string, category?: {name: string, path: string}, language?: string}} options */
export function createSeo({
  path = '/',
  name = HOME_TITLE,
  description = HOME_DESCRIPTION,
  kind = 'home',
  category,
  language = 'en'
} = {}) {
  const normalizedPath =
    path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  const url = SITE_URL + normalizedPath;
  const title = kind === 'home' ? HOME_TITLE : `${name}｜OpenAA Box`;
  const summary = (kind === 'home' ? HOME_DESCRIPTION : description).replace(/\s+/g, ' ').trim();
  const image = `${SITE_URL}/favicon/android-chrome-512x512.png`;
  const graph = [
    {
      '@type':
        kind === 'home'
          ? 'WebSite'
          : kind === 'category'
            ? 'CollectionPage'
            : kind === 'page' ? 'WebPage' : 'WebApplication',
      '@id': `${url}#${kind}`,
      name: kind === 'home' ? 'OpenAA Box' : name,
      ...(kind === 'home' ? { alternateName: ['Box 百宝箱', 'Box 工具箱', 'OpenAA 工具箱'] } : {}),
      url,
      description: summary,
      inLanguage: language,
      ...(kind === 'tool'
        ? {
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
          }
        : {})
    }
  ];
  if (kind !== 'home') {
    const items = [
      { '@type': 'ListItem', position: 1, name: 'OpenAA Box', item: `${SITE_URL}/` }
    ];
    if (category)
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: category.name,
        item: `${SITE_URL}/${category.path.replace(/^\/+|\/+$/g, '')}/`
      });
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name,
      item: url
    });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items });
  }
  return {
    title,
    description: summary,
    url,
    image,
    jsonLd: { '@context': 'https://schema.org', '@graph': graph }
  };
}
