export const infoPages = {
  about: {
    kind: 'page', name: 'About this site', zhName: '关于本站',
    description: 'Learn about OpenAA Box, its free online tools, and the open-source project behind it.',
    zhDescription: '了解 OpenAA Box 百宝箱、免费在线工具及开源项目来源。'
  },
  privacy: {
    kind: 'page', name: 'Privacy policy', zhName: '隐私政策',
    description: 'How OpenAA Box handles browser storage, tool inputs, third-party services and feedback.',
    zhDescription: '了解 OpenAA Box 的浏览器存储、工具数据、第三方服务及反馈隐私说明。'
  }
};
export function getInfoPage(path) {
  return Object.prototype.hasOwnProperty.call(infoPages, path) ? infoPages[path] : undefined;
}
