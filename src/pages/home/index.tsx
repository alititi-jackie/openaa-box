import { Box, Link, Typography, useTheme } from '@mui/material';
import Hero from 'components/Hero';
import Categories from './Categories';
import { useUserTypeFilter } from 'providers/UserTypeFilterProvider';
import UserTypeFilter from '@components/UserTypeFilter';

import { useTranslation } from 'react-i18next';

export default function Home() {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage === 'zh';
  const theme = useTheme();
  const { selectedUserTypes, setSelectedUserTypes } = useUserTypeFilter();
  return (
    <Box
      padding={{
        xs: 1,
        md: 3,
        lg: 5
      }}
      sx={{
        background: `url(/assets/${
          theme.palette.mode === 'dark'
            ? 'background-dark.png'
            : 'background.svg'
        })`,
        backgroundColor: 'background.default'
      }}
      display={'flex'}
      flexDirection={'column'}
      alignItems={'center'}
      justifyContent={'center'}
      width={'100%'}
    >
      <Hero />
      <Box my={3}>
        <UserTypeFilter
          selectedUserTypes={selectedUserTypes}
          onUserTypesChange={setSelectedUserTypes}
        />
      </Box>
      <Categories />
      <Box component="section" sx={{ width: '90%', maxWidth: 1000, mt: 4, p: 2, border: 1, borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper' }}>
        <Typography component="h2" variant="h6">{zh ? '关于 OpenAA Box 百宝箱' : 'About OpenAA Box'}</Typography>
        <Typography>{zh ? '免费的在线工具箱与实用工具库，提供图片、PDF、音视频、文本、格式转换和计算工具。' : 'Free online toolbox for images, PDFs, audio, video, text, conversions and calculations.'}</Typography>
        <Link href="https://tools.openaa.com/">{zh ? 'OpenAA 生活工具库 — 美国华人实用生活工具' : 'OpenAA Tools — US everyday life utilities'}</Link>
      </Box>
    </Box>
  );
}
