import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import QrCodeScannerRoundedIcon from '@mui/icons-material/QrCodeScannerRounded';
import SectionHeader from '../components/SectionHeader';

export default function ScanQrPage() {
  return (
    <Box>
      <SectionHeader title="Scan QR" subtitle="Simulation : scanner un code QR pour identifier un article." />
      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
        <Stack spacing={1.5} alignItems="flex-start">
          <Typography variant="body2" color="text.secondary">
            Cette page est prête pour intégrer une librairie de scan (WebRTC) ou un flux mobile.
          </Typography>
          <Button variant="contained" startIcon={<QrCodeScannerRoundedIcon />}>
            Simuler un scan
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
