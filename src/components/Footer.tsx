import { Box, Link, Stack, Typography } from '@mui/material';

const familySites = [
  ['OpenAA', 'https://openaa.com/'],
  ['Go导航', 'https://go.openaa.com/'],
  ['EN英语', 'https://en.openaa.com/'],
  ['DMV题库', 'https://dmv.openaa.com/'],
  ['Tools工具', 'https://tools.openaa.com/'],
  ['Number手机靓号', 'https://number.openaa.com/']
] as const;

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        py: 3,
        px: 2,
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.default'
      }}
    >
      <Stack
        direction="row"
        justifyContent="center"
        flexWrap="wrap"
        sx={{ gap: 3, mb: 1.5 }}
      >
        {familySites.map(([label, href]) => (
          <Link
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
            sx={{ fontSize: 14, color: 'text.secondary' }}
          >
            {label}
          </Link>
        ))}
      </Stack>
      <Typography
        variant="body2"
        sx={{ fontSize: 14, color: 'text.secondary' }}
      >
        By OpenAA ·{' '}
        <Link
          href="https://openaa.com/"
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          sx={{ color: 'primary.main' }}
        >
          openaa.com
        </Link>
      </Typography>
    </Box>
  );
}
