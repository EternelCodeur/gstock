import { Box, Button, Grid, Paper, Stack, Typography } from '@mui/material';
import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import SectionHeader from '../../components/SectionHeader';
import KpiCard from '../../components/KpiCard';
import { borrowRequests, movements, users } from '../../data/mockData';
import { isPast } from '../../utils/format';

export default function AdminReportsPage() {
  const overdue = borrowRequests.filter((r) => r.status === 'approved' && isPast(r.dueAt)).length;
  const sanctions = users.reduce((acc, u) => acc + (u.lateReturns >= 3 ? 1 : 0), 0);

  return (
    <Box>
      <SectionHeader
        title="Rapports & sanctions"
        subtitle="Export des rapports, suivi retards cumulés, sanctions automatiques et blocages (mock)."
        right={
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" startIcon={<FileDownloadRoundedIcon />}
              onClick={() => {
                void movements;
              }}
            >
              Export CSV
            </Button>
            <Button variant="contained" startIcon={<GavelRoundedIcon />}
              onClick={() => {
                void users;
              }}
            >
              Appliquer sanctions
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <KpiCard title="Mouvements" value={String(movements.length)} icon={<FileDownloadRoundedIcon color="primary" />} />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Retards en cours"
            value={String(overdue)}
            icon={<GavelRoundedIcon color="primary" />}
            tone={overdue > 0 ? 'danger' : 'success'}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Sanctions potentielles"
            value={String(sanctions)}
            icon={<GavelRoundedIcon color="primary" />}
            tone={sanctions > 0 ? 'warning' : 'success'}
            subtitle="Règle démo: retards >= 3"
          />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 1 }}>
          Règles de sanctions (démo)
        </Typography>
        <Stack spacing={0.75}>
          <Typography variant="body2" color="text.secondary">
            - Blocage automatique si retards cumulés ≥ 5.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            - Avertissement si retards cumulés ≥ 3.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            - Les règles finales seront définies côté Laravel (policies / jobs / scheduler).
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}
