import { Box } from '@mui/material';
import Hero from 'components/Hero';
import Categories from './Categories';
import { useUserTypeFilter } from 'providers/UserTypeFilterProvider';
import UserTypeFilter from '@components/UserTypeFilter';


export default function Home() {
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
    </Box>
  );
}
