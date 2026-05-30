import { Box, Grid, Paper, Typography } from '@mui/material';
import GppGoodRoundedIcon from '@mui/icons-material/GppGoodRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import SectionHeader from '../../components/SectionHeader';
import KpiCard from '../../components/KpiCard';
import { borrowRequests, stockItems, users } from '../../data/mockData';
import { isPast } from '../../utils/format';

export default function AdminDashboardPage() {
  const blocked = users.filter((u) => u.status === 'blocked').length;
  const employees = users.filter((u) => u.role === 'employee').length;
  const lowStock = stockItems.filter((i) => i.availableQty <= i.reorderPoint).length;
  const overdue = borrowRequests.filter((r) => r.status === 'approved' && isPast(r.dueAt)).length;

  const topBorrowed = [
    { name: 'Cartons 50x40', count: 28 },
    { name: 'Ruban 48mm', count: 19 },
    { name: 'Gants nitrile', count: 16 },
    { name: 'Étiquettes A6', count: 11 },
  ];

  return (
    <Box>
      <SectionHeader
        title="Dashboard global"
        subtitle="Vue synthétique : ruptures, retards, sanctions, usage des articles."
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <KpiCard
            title="Employés"
            value={String(employees)}
            icon={<PeopleAltRoundedIcon color="primary" />}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <KpiCard
            title="Comptes bloqués"
            value={String(blocked)}
            icon={<GppGoodRoundedIcon color="primary" />}
            tone={blocked > 0 ? 'warning' : 'success'}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <KpiCard
            title="Alertes stock"
            value={String(lowStock)}
            icon={<Inventory2RoundedIcon color="primary" />}
            tone={lowStock > 0 ? 'warning' : 'success'}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <KpiCard
            title="Retards"
            value={String(overdue)}
            icon={<AccessTimeRoundedIcon color="primary" />}
            tone={overdue > 0 ? 'danger' : 'success'}
          />
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 1 }}>
          Articles les plus empruntés
        </Typography>
        <Box sx={{ width: '100%', height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topBorrowed} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} height={60} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#1E40AF" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Paper>
    </Box>
  );
}
