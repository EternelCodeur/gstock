import { Box, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import KpiCard from '../../components/KpiCard';
import SectionHeader from '../../components/SectionHeader';
import { borrowRequests, stockItems } from '../../data/mockData';
import { isPast } from '../../utils/format';

export default function EmployeeDashboardPage() {
  const myEmployeeId = 'emp-007';
  const mine = borrowRequests.filter((r) => r.employeeId === myEmployeeId);
  const active = mine.filter((r) => r.status === 'approved');
  const overdue = active.filter((r) => isPast(r.dueAt));
  const lowStock = stockItems.filter((i) => i.availableQty <= i.reorderPoint);

  return (
    <Box>
      <SectionHeader
        title="Tableau de bord"
        subtitle="Suivi personnel des emprunts, retours et alertes stock"
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Emprunts actifs"
            value={String(active.length)}
            icon={<Inventory2RoundedIcon color="primary" />}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Retards"
            value={String(overdue.length)}
            icon={<AccessTimeRoundedIcon color="primary" />}
            tone={overdue.length > 0 ? 'danger' : 'success'}
            subtitle={overdue.length > 0 ? 'Action requise' : 'OK'}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Articles en seuil"
            value={String(lowStock.length)}
            icon={<WarningAmberRoundedIcon color="primary" />}
            tone={lowStock.length > 0 ? 'warning' : 'success'}
            subtitle={lowStock.length > 0 ? 'Prévoir réassort' : 'OK'}
          />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 1 }}>
          Emprunts en cours
        </Typography>
        <Stack spacing={1.25}>
          {active.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Aucun emprunt actif.
            </Typography>
          ) : (
            active.map((r) => {
              const late = isPast(r.dueAt);
              return (
                <Paper
                  key={r.id}
                  variant="outlined"
                  sx={{ p: 1.5, borderRadius: 2.5, display: 'flex', alignItems: 'center' }}
                >
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 800 }} noWrap>
                      {r.itemName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      Quantité: {r.approvedQty ?? r.requestedQty} • Retour prévu: {new Date(r.dueAt).toLocaleDateString('fr-FR')}
                    </Typography>
                  </Box>
                  <Chip
                    label={late ? 'En retard' : 'En cours'}
                    color={late ? 'error' : 'success'}
                    variant="outlined"
                    sx={{ fontWeight: 800 }}
                  />
                </Paper>
              );
            })
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
