import { Alert, AlertTitle, Stack } from '@mui/material';

export default function AlertBanner({
  severity,
  title,
  message,
}: {
  severity: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
}) {
  return (
    <Stack sx={{ mb: 2 }}>
      <Alert severity={severity} variant="outlined">
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Stack>
  );
}
