import { getToolsByCategory } from '@tools/index';
import { Box, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import { categoriesColors } from 'config/uiConfig';
import { Icon } from '@iconify/react';
import { useTranslation } from 'react-i18next';
import { validNamespaces } from '../../i18n';
import { useUserTypeFilter } from '../../providers/UserTypeFilterProvider';

type ArrayElement<ArrayType extends readonly unknown[]> =
  ArrayType extends readonly (infer ElementType)[] ? ElementType : never;

const SingleCategory = function ({
  category,
  index
}: {
  category: ArrayElement<ReturnType<typeof getToolsByCategory>>;
  index: number;
}) {
  const { t } = useTranslation(validNamespaces);

  const categoryTitle = category.title;
  const categoryDescription = category.description;
  const seeAllText = t('translation:categories.seeAll', 'See all {{title}}', {
    title: categoryTitle
  });
  const tryText = t('translation:categories.try', 'Try {{title}}', {
    title: category.example.title ? t(category.example.title as import('../../i18n').FullI18nKey) : ''
  });

  return (
    <div className="oa-card oa-box-category-card">
          <Stack
            direction={'column'}
            height={'100%'}
            justifyContent={'space-between'}
          >
            <Box>
              <Stack direction={'row'} spacing={2} alignItems={'center'}>
                <Icon
                  icon={category.icon}
                  fontSize={'60px'}
                  color={categoriesColors[index % categoriesColors.length]}
                />
                <Link
                  className="oa-card-title"
                  to={'/categories/' + category.type}
                >
                  {categoryTitle}
                </Link>
              </Stack>
              <Typography className="oa-card-desc">{categoryDescription}</Typography>
            </Box>
            <div className="oa-box-card-actions">
              <Link className="oa-btn oa-btn-block" to={'/categories/' + category.type}>{seeAllText}</Link>
              <Link className="oa-btn-secondary oa-btn-block" to={'/' + category.example.path.replace(/^\/+/, '')}>{tryText}</Link>
            </div>
          </Stack>
    </div>
  );
};

export default function Categories() {
  const { selectedUserTypes } = useUserTypeFilter();
  const { t } = useTranslation(validNamespaces);
  const categories = getToolsByCategory(selectedUserTypes, t);

  return (
    <div className="oa-box-card-grid">
      {categories.map((category, index) => (
        <SingleCategory key={category.type} category={category} index={index} />
      ))}
    </div>
  );
}
