import { Paper, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

export default function KpiCard({
  title,
  value,
  icon,
  tone = 'default',
  subtitle,
}: {
  title: string;
  value: string;
  icon: ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'danger';
  subtitle?: string;
}) {
  const borderColor =
    tone === 'success'
      ? 'success.light'
      : tone === 'warning'
        ? 'warning.light'
        : tone === 'danger'
          ? 'error.light'
          : 'divider';

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 3,
        borderColor,
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Paper
          variant="outlined"
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.5,
            display: 'grid',
            placeItems: 'center',
            borderColor,
            bgcolor: 'background.paper',
          }}
        >
          {icon}
        </Paper>
        <Stack spacing={0.25} sx={{ minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 900, lineHeight: 1.2 }}>
            {value}
          </Typography>
          {subtitle ? (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          ) : null}
        </Stack>
      </Stack>
    </Paper>
  );
}
