import { Box, Link, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import ToolHeader from './ToolHeader';
import AllTools from './allTools/AllTools';
import { getToolsByCategory } from '@tools/index';
import {
  capitalizeFirstLetter
} from '../utils/string';
import { IconifyIcon } from '@iconify/react';
import { useTranslation } from 'react-i18next';
import { ToolCategory } from '@tools/defineTool';
import { FullI18nKey, validNamespaces } from '../i18n';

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
  i18n: {
    name: FullI18nKey;
    description: FullI18nKey;
    shortDescription: FullI18nKey;
  };
}) {
  const { t, i18n: locale } = useTranslation(validNamespaces);
  const toolTitle = t(i18n.name);
  const toolDescription = t(i18n.description);
  const category = getToolsByCategory([], t).find(item => item.type === type);
  const otherCategoryTools =
    category?.tools.filter(tool => tool.path !== fullPath)
      .map((tool) => ({
        title: tool.name,
        description: tool.shortDescription,
        link: '/' + tool.path,
        icon: tool.icon
      })) ?? [];

  const relatedLink = ['image-generic/compress', 'converters/convert-to-jpg', 'string/password-generator', 'time/time-between-dates'].includes(fullPath);
  return (
    <Box
      width={'100%'}
      display={'flex'}
      flexDirection={'column'}
      alignItems={'center'}
      sx={{ minWidth: 0 }}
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
        <hr style={{ border: 0, borderTop: "1px solid var(--oa-border)", margin: "32px 0" }} />
        <AllTools
          title={t('translation:toolLayout.allToolsTitle', '', {
            type: capitalizeFirstLetter(category?.title ?? type)
          })}
          toolCards={otherCategoryTools}
        />
      </Box>
    </Box>
  );
}
