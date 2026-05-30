import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';
import { useMemo, useState } from 'react';
import SectionHeader from '../../components/SectionHeader';
import { borrowRequests } from '../../data/mockData';
import { formatDateTime, isPast } from '../../utils/format';

export default function ManagerReturnsPage() {
  const [filter, setFilter] = useState('');

  const approved = useMemo(() => borrowRequests.filter((r) => r.status === 'approved'), []);

  const rows = useMemo(() => {
    return approved.filter((r) =>
      `${r.employeeName} ${r.itemName} ${r.id}`.toLowerCase().includes(filter.trim().toLowerCase())
    );
  }, [approved, filter]);

  return (
    <Box>
      <SectionHeader
        title="Validation des retours"
        subtitle="Contrôle état des articles, validation retour, réajustement stock (API Laravel)."
        right={
          <TextField
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filtrer..."
          />
        }
      />

      <Grid container spacing={2}>
        {rows.length === 0 ? (
          <Grid item xs={12}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
              <Typography variant="body2" color="text.secondary">
                Aucun retour en attente.
              </Typography>
            </Paper>
          </Grid>
        ) : null}

        {rows.map((r) => {
          const late = isPast(r.dueAt);
          return (
            <Grid key={r.id} item xs={12} lg={6}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
                <Stack spacing={1.25}>
                  <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 900 }} noWrap>
                        {r.itemName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {r.employeeName} • Réf: {r.id}
                      </Typography>
                    </Box>
                    <Chip
                      label={late ? 'En retard' : 'Dans les délais'}
                      color={late ? 'error' : 'success'}
                      variant="outlined"
                      size="small"
                    />
                  </Stack>

                  <Divider />

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Stack spacing={0.25} sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Quantité validée
                      </Typography>
                      <Typography sx={{ fontWeight: 900 }}>{r.approvedQty ?? r.requestedQty}</Typography>
                    </Stack>
                    <Stack spacing={0.25} sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Sortie stock
                      </Typography>
                      <Typography sx={{ fontWeight: 900 }}>{formatDateTime(r.requestedAt)}</Typography>
                    </Stack>
                    <Stack spacing={0.25} sx={{ flex: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Retour prévu
                      </Typography>
                      <Typography sx={{ fontWeight: 900 }}>{formatDateTime(r.dueAt)}</Typography>
                    </Stack>
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25}>
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<TaskAltRoundedIcon />}
                      onClick={() => {
                        void r;
                      }}
                    >
                      Valider retour (OK)
                    </Button>
                    <Button
                      fullWidth
                      variant="outlined"
                      color="warning"
                      startIcon={<ReportProblemRoundedIcon />}
                      onClick={() => {
                        void r;
                      }}
                    >
                      Signaler dégradation
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
