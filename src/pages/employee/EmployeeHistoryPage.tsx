import {
  Avatar,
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
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useMemo, useState } from 'react';
import SectionHeader from '../../components/SectionHeader';
import { borrowRequests, type BorrowRequest } from '../../data/mockData';
import { formatDateTime, isPast } from '../../utils/format';

export default function EmployeeHistoryPage() {
  const myEmployeeId = 'emp-007';

  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return borrowRequests
      .filter((r) => r.employeeId === myEmployeeId)
      .filter((r) => {
        if (!q) return true;
        return `${r.id} ${r.itemName} ${r.status}`.toLowerCase().includes(q);
      });
  }, [myEmployeeId, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const statusChip = (s: BorrowRequest['status']) => {
    const color =
      s === 'approved'
        ? 'success'
        : s === 'pending'
          ? 'warning'
          : s === 'rejected'
            ? 'error'
            : 'info';
    return <Chip label={s} color={color} variant="outlined" size="small" sx={{ fontWeight: 800 }} />;
  };

  return (
    <Box>
      <SectionHeader
        title="Historique"
        subtitle="Emprunts, validations et retours"
        right={
          <TextField
            size="small"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher (réf., article, statut)"
            InputProps={{
              startAdornment: <SearchRoundedIcon fontSize="small" />,
            }}
          />
        }
      />

      <Grid container spacing={2}>
        {slice.map((r) => {
          const due = String(r.dueAt);
          const late = isPast(due) && r.status === 'approved';

          return (
            <Grid key={r.id} item xs={12} sm={6} lg={4}>
              <Paper
                variant="outlined"
                sx={{
                  borderRadius: 3,
                  p: 2,
                  height: '100%',
                  boxShadow: '0 10px 24px rgba(17,24,39,0.06)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 16px 34px rgba(17,24,39,0.10)',
                  },
                }}
              >
                <Stack spacing={1.25}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ width: 52, height: 52, bgcolor: 'secondary.dark' }}>
                      {r.itemName.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 900 }} noWrap>
                        {r.itemName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        Réf: {r.id}
                      </Typography>
                    </Box>
                    {statusChip(r.status)}
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip
                      label={`Demandé: ${formatDateTime(r.requestedAt)}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontWeight: 800 }}
                    />
                    <Chip
                      label={`Retour: ${formatDateTime(due)}`}
                      size="small"
                      variant="outlined"
                      color={late ? 'error' : 'default'}
                      sx={{ fontWeight: 800 }}
                    />
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip
                      label={`Qté demandée: ${r.requestedQty}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontWeight: 800 }}
                    />
                    <Chip
                      label={`Qté validée: ${r.approvedQty ?? '-'}`}
                      size="small"
                      variant="outlined"
                      sx={{ fontWeight: 800 }}
                    />
                  </Stack>

                  <Divider />

                  <Stack direction="row" spacing={1} justifyContent="space-between">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => {
                        void r;
                      }}
                    >
                      Détails
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      disabled={r.status !== 'approved'}
                      onClick={() => {
                        void r;
                      }}
                    >
                      Déclarer retour
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Paper variant="outlined" sx={{ mt: 2, borderRadius: 3, p: 1.25 }}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">
            {filtered.length} élément(s)
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button
              size="small"
              variant="outlined"
              startIcon={<ChevronLeftRoundedIcon />}
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Préc.
            </Button>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              {safePage} / {totalPages}
            </Typography>
            <Button
              size="small"
              variant="outlined"
              endIcon={<ChevronRightRoundedIcon />}
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              Suiv.
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
