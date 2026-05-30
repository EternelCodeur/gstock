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
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import SectionHeader from '../components/SectionHeader';
import { stockItems, type StockItem } from '../data/mockData';
import { useMemo, useState } from 'react';

export default function ArticlesPage() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stockItems;
    return stockItems.filter((i) => `${i.name} ${i.sku} ${i.category}`.toLowerCase().includes(q));
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const slice = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  return (
    <Box>
      <SectionHeader
        title="Articles"
        subtitle="Catalogue des articles (mock)"
        right={
          <TextField
            size="small"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher un article…"
            InputProps={{
              startAdornment: <SearchRoundedIcon fontSize="small" />,
            }}
          />
        }
      />

      <Grid container spacing={2}>
        {slice.map((i: StockItem) => {
          const low = i.availableQty <= i.reorderPoint;
          return (
            <Grid key={i.id} item xs={12} sm={6} lg={4}>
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
                  <Stack direction="row" spacing={1} alignItems="flex-start" justifyContent="space-between">
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontWeight: 900 }} noWrap>
                        {i.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" noWrap>
                        SKU: {i.sku}
                      </Typography>
                    </Box>
                    <Chip
                      label={low ? 'Stock faible' : 'OK'}
                      color={low ? 'warning' : 'success'}
                      variant="outlined"
                      size="small"
                      sx={{ fontWeight: 800 }}
                    />
                  </Stack>

                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip label={i.category} color="info" variant="outlined" size="small" sx={{ fontWeight: 800 }} />
                    <Chip
                      label={`Dispo: ${i.availableQty} ${i.unit}`}
                      variant="outlined"
                      size="small"
                      sx={{ fontWeight: 800 }}
                    />
                    <Chip
                      label={`Seuil: ${i.reorderPoint}`}
                      variant="outlined"
                      size="small"
                      color={low ? 'warning' : 'default'}
                      sx={{ fontWeight: 800 }}
                    />
                  </Stack>

                  <Divider />

                  <Stack direction="row" spacing={1} justifyContent="space-between">
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => {
                        void i;
                      }}
                    >
                      Voir
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      disabled={!low}
                      onClick={() => {
                        void i;
                      }}
                    >
                      Réappro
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
            {filtered.length} article(s)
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
