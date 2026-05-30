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
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import { useMemo, useState } from 'react';
import SectionHeader from '../../components/SectionHeader';
import { borrowRequests, type BorrowRequest } from '../../data/mockData';
import { formatDateTime } from '../../utils/format';

type Row = BorrowRequest;

export default function ManagerRequestsPage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filtered = useMemo<Row[]>(() => {
    const q = query.trim().toLowerCase();
    return borrowRequests
      .filter((r) => r.status === 'pending')
      .filter((r) => {
        if (!q) return true;
        return `${r.employeeName} ${r.itemName} ${r.id}`.toLowerCase().includes(q);
      });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = useMemo<Row[]>(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  return (
    <Box>
      <SectionHeader
        title="Demandes en attente"
        subtitle="Valide ou refuse les demandes d’emprunt. La déduction du stock sera effectuée après validation (API Laravel)."
        right={
          <TextField
            size="small"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher (employé, article, réf.)"
            InputProps={{
              startAdornment: <SearchRoundedIcon fontSize="small" />,
            }}
          />
        }
      />

      <Grid container spacing={2}>
        {slice.map((r) => (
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
                    {r.employeeName.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()}
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 900 }} noWrap>
                      {r.employeeName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {r.itemName}
                    </Typography>
                  </Box>
                  <Chip
                    label="En attente"
                    color="warning"
                    variant="outlined"
                    size="small"
                    sx={{ fontWeight: 800 }}
                  />
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip label={`Réf: ${r.id}`} size="small" variant="outlined" sx={{ fontWeight: 800 }} />
                  <Chip label={`Qté: ${r.requestedQty}`} size="small" variant="outlined" sx={{ fontWeight: 800 }} />
                  <Chip
                    label={`Demandé: ${formatDateTime(r.requestedAt)}`}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 800 }}
                  />
                </Stack>

                {r.notes ? (
                  <Typography variant="body2" color="text.secondary" sx={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {r.notes}
                  </Typography>
                ) : null}

                <Divider />

                <Stack direction="row" spacing={1} justifyContent="space-between">
                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<CheckCircleRoundedIcon />}
                    onClick={() => {
                      void r;
                    }}
                  >
                    Valider
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<CancelRoundedIcon />}
                    onClick={() => {
                      void r;
                    }}
                  >
                    Refuser
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Paper variant="outlined" sx={{ mt: 2, borderRadius: 3, p: 1.25 }}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
          <Typography variant="body2" color="text.secondary">
            {filtered.length} demande(s) en attente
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
