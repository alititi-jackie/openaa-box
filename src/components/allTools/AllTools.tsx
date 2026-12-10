import { Box, Typography } from '@mui/material';
import ToolCard from './ToolCard';
import { IconifyIcon } from '@iconify/react';
import { useTranslation } from 'react-i18next';
import { FullI18nKey, validNamespaces } from '../../i18n';

export interface ToolCardProps {
  title: FullI18nKey;
  description: FullI18nKey;
  link: string;
  icon: IconifyIcon | string;
}

interface AllToolsProps {
  title: string;
  toolCards: ToolCardProps[];
}

export default function AllTools({ title, toolCards }: AllToolsProps) {
  const { t } = useTranslation(validNamespaces);
  return (
    <Box mt={3}>
      <Typography component="h2" mb={2} fontSize={21} fontWeight={700} color="var(--oa-text)">
        {title}
      </Typography>
      <div className="oa-box-card-grid">
        {toolCards.map((card) => (
          <ToolCard
            key={card.link}
            title={t(card.title)}
            description={t(card.description)}
            link={card.link}
            icon={card.icon}
          />
        ))}
      </div>
    </Box>
  );
}
