import { Box, Link, Stack, Typography } from '@mui/material';

import sites from '../config/openaa-sites.json';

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
        {sites.map(({id,label,url:href}) => (
          <Link
            key={href}
            href={href}
            target={id==="box"?undefined:"_blank"}
            aria-current={id==="box"?"page":undefined}
            rel="noopener noreferrer"
            underline="hover"
            sx={{ fontSize: 14, color: 'text.secondary', fontWeight: id==="box"?700:400 }}
          >
            {label}
          </Link>
        ))}
      </Stack>
      <Typography
        variant="body2"
        sx={{ fontSize: 14, color: 'text.secondary' }}
      >
        © {new Date().getFullYear()} OpenAA Box
      </Typography>
    </Box>
  );
}
