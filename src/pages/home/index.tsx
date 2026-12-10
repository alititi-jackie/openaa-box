import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import Hero from 'components/Hero';
import Categories from './Categories';
import { useUserTypeFilter } from 'providers/UserTypeFilterProvider';
import UserTypeFilter from '@components/UserTypeFilter';


export default function Home() {
  const { i18n } = useTranslation();
  const zh = i18n.resolvedLanguage?.startsWith('zh');
  const { selectedUserTypes, setSelectedUserTypes } = useUserTypeFilter();
  return (
    <Box className="oa-box-directory"
      sx={{ px: "var(--oa-gutter)", py: 3 }}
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
      <section className="oa-content" style={{ width: '100%', marginTop: 24 }} aria-labelledby="box-about-title">
        <h2 id="box-about-title">{zh ? '关于 OpenAA Box 百宝箱' : 'About OpenAA Box'}</h2>
        <p>{zh ? '免费的在线工具箱与实用工具库，提供图片、PDF、音视频、文本、格式转换和计算工具。' : 'Free online toolbox for images, PDFs, audio, video, text, conversions and calculations.'}</p>
        <p><a href="https://tools.openaa.com/">{zh ? 'OpenAA 生活工具库 — 美国华人实用生活工具' : 'OpenAA Tools — US everyday life utilities'}</a></p>
      </section>
    </Box>
  );
}
