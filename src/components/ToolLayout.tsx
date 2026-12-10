import { Box, Link, Typography } from '@mui/material';
import React, { ReactNode } from 'react';
import ToolHeader from './ToolHeader';
import Separator from './Separator';
import AllTools from './allTools/AllTools';
import { getToolsByCategory } from '@tools/index';
import {
  capitalizeFirstLetter,
  getI18nNamespaceFromToolCategory
} from '../utils/string';
import { IconifyIcon } from '@iconify/react';
import { useTranslation } from 'react-i18next';
import { ToolCategory } from '@tools/defineTool';
import { FullI18nKey } from '../i18n';

export default function ToolLayout({
  children,
  icon,
  i18n,
  type,
  fullPath
}: {
  icon?: IconifyIcon | string;
  type: ToolCategory;
  fullPath: string;
  children: ReactNode;
  i18n?: {
    name: FullI18nKey;
    description: FullI18nKey;
    shortDescription: FullI18nKey;
  };
}) {
  const { t, i18n: locale } = useTranslation([
    'translation',
    getI18nNamespaceFromToolCategory(type)
  ]);

  // Use i18n keys if available, otherwise fall back to provided strings
  //@ts-ignore
  const toolTitle: string = t(i18n.name);
  //@ts-ignore
  const toolDescription: string = t(i18n.description);

  const otherCategoryTools =
    getToolsByCategory([], t)
      .find((category) => category.type === type)
      ?.tools.filter((tool) => t(tool.name) !== toolTitle)
      .map((tool) => ({
        title: tool.name,
        description: tool.shortDescription,
        link: '/' + tool.path,
        icon: tool.icon
      })) ?? [];

  const relatedLinks: Record<string, [string, string, string]> = {
    'image-generic/compress': ['image-compressor', '图片压缩', 'Image compressor'],
    'converters/convert-to-jpg': ['image-converter', '图片格式转换', 'Image converter'],
    'string/password-generator': ['password-generator', '密码生成器', 'Password generator'],
    'time/time-between-dates': ['date-difference', '日期间隔计算', 'Date difference']
  };
  const relatedLink = relatedLinks[fullPath.replace(/^\/+|\/+$/g, '')];
  return (
    <Box
      width={'100%'}
      display={'flex'}
      flexDirection={'column'}
      alignItems={'center'}
      sx={{ backgroundColor: 'background.default' }}
    >
      <Box className="oa-wrap" sx={{ minWidth: 0, pb: 3 }}>
        <ToolHeader
          title={toolTitle}
          description={toolDescription}
          icon={icon}
          type={type}
          path={fullPath}
        />
        {children}
        {relatedLink && <Box sx={{ mt: 3, p: 2, border: 1, borderColor: 'var(--oa-border)', borderRadius: 2 }}><Typography component="h2" variant="h6">{locale.resolvedLanguage === 'zh' ? 'OpenAA 生活工具库 · 相关工具' : 'Related tools from OpenAA Tools'}</Typography><Link href="https://tools.openaa.com/">{locale.resolvedLanguage === 'zh' ? '查看美国生活工具' : 'Explore US life tools'}</Link></Box>}
        <Separator backgroundColor="#5581b5" margin="50px" />
        <AllTools
          title={t('translation:toolLayout.allToolsTitle', '', {
            type: capitalizeFirstLetter(
              getToolsByCategory([], t).find(
                (category) => category.type === type
              )!.title
            )
          })}
          toolCards={otherCategoryTools}
        />
      </Box>
    </Box>
  );
}
