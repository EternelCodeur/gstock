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
import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded';
import BlockRoundedIcon from '@mui/icons-material/BlockRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import SectionHeader from '../../components/SectionHeader';
import { users, type User } from '../../data/mockData';

import { useMemo, useState } from 'react';

type Row = User;

export default function AdminUsersPage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => `${u.name} ${u.email} ${u.role} ${u.status}`.toLowerCase().includes(q));
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const roleChipColor = (role: Row['role']) => {
    if (role === 'admin') return 'info' as const;
    if (role === 'manager') return 'warning' as const;
    return 'success' as const;
  };

  return (
    <Box>
      <SectionHeader
        title="Gestion des utilisateurs"
        subtitle="Création, modification, suppression, blocage (à brancher sur l’API Laravel)."
        right={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
            <TextField
              size="small"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Rechercher un utilisateur…"
              InputProps={{
                startAdornment: <SearchRoundedIcon fontSize="small" />,
              }}
            />
            <Button variant="contained" startIcon={<PersonAddAltRoundedIcon />}>
              Nouvel utilisateur
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={2}>
        {slice.map((u) => (
          <Grid key={u.id} item xs={12} sm={6} lg={4}>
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
                    {u.name.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()}
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 900 }} noWrap>
                      {u.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {u.email}
                    </Typography>
                  </Box>
                  <Chip
                    label={u.status === 'active' ? 'Actif' : 'Bloqué'}
                    color={u.status === 'active' ? 'success' : 'error'}
                    variant="outlined"
                    size="small"
                    sx={{ fontWeight: 800 }}
                  />
                </Stack>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Chip
                    label={u.role}
                    color={roleChipColor(u.role)}
                    size="small"
                    variant="outlined"
                    sx={{ fontWeight: 800 }}
                  />
                  <Chip
                    label={`Retards: ${u.lateReturns}`}
                    color={u.lateReturns >= 3 ? 'warning' : 'default'}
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
                    startIcon={<EditRoundedIcon />}
                    onClick={() => {
                      void u;
                    }}
                  >
                    Modifier
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<BlockRoundedIcon />}
                    onClick={() => {
                      void u;
                    }}
                  >
                    Bloquer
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
            {filtered.length} utilisateur(s)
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
