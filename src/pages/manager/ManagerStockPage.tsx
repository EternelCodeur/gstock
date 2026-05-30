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
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import SectionHeader from '../../components/SectionHeader';
import KpiCard from '../../components/KpiCard';
import { movements, stockItems, type StockMovement, type StockItem } from '../../data/mockData';
import { formatDateTime } from '../../utils/format';

import { useMemo, useState } from 'react';

export default function ManagerStockPage() {
  const lowStock = stockItems.filter((i) => i.availableQty <= i.reorderPoint);

  const [stockQuery, setStockQuery] = useState('');
  const [stockPage, setStockPage] = useState(1);
  const stockPageSize = 6;

  const [mvQuery, setMvQuery] = useState('');
  const [mvPage, setMvPage] = useState(1);
  const mvPageSize = 6;

  const filteredStock = useMemo(() => {
    const q = stockQuery.trim().toLowerCase();
    if (!q) return stockItems;
    return stockItems.filter((i) => `${i.name} ${i.sku} ${i.category}`.toLowerCase().includes(q));
  }, [stockQuery]);

  const stockTotalPages = Math.max(1, Math.ceil(filteredStock.length / stockPageSize));
  const safeStockPage = Math.min(stockPage, stockTotalPages);
  const stockSlice = useMemo(() => {
    const start = (safeStockPage - 1) * stockPageSize;
    return filteredStock.slice(start, start + stockPageSize);
  }, [filteredStock, safeStockPage]);

  const filteredMovements = useMemo(() => {
    const q = mvQuery.trim().toLowerCase();
    if (!q) return movements;
    return movements.filter((m) => `${m.type} ${m.itemName} ${m.actor} ${m.reference ?? ''}`.toLowerCase().includes(q));
  }, [mvQuery]);

  const mvTotalPages = Math.max(1, Math.ceil(filteredMovements.length / mvPageSize));
  const safeMvPage = Math.min(mvPage, mvTotalPages);
  const mvSlice = useMemo(() => {
    const start = (safeMvPage - 1) * mvPageSize;
    return filteredMovements.slice(start, start + mvPageSize);
  }, [filteredMovements, safeMvPage]);

  const movementChip = (t: StockMovement['type']) => {
    const icon = t === 'in' ? <TrendingUpRoundedIcon /> : t === 'out' ? <TrendingDownRoundedIcon /> : <TuneRoundedIcon />;
    const label = t === 'in' ? 'Entrée' : t === 'out' ? 'Sortie' : 'Ajust.';
    const color = t === 'in' ? 'success' : t === 'out' ? 'error' : 'info';
    return <Chip icon={icon} label={label} color={color} variant="outlined" size="small" sx={{ fontWeight: 800 }} />;
  };

  return (
    <Box>
      <SectionHeader
        title="Stock & mouvements"
        subtitle="Vue en temps réel (mock). Brancher ensuite sur l’API Laravel pour entrées/sorties et suivi live."
      />

      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <KpiCard title="Articles" value={String(stockItems.length)} icon={<TuneRoundedIcon color="primary" />} />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard
            title="Alertes stock"
            value={String(lowStock.length)}
            icon={<TrendingDownRoundedIcon color="primary" />}
            tone={lowStock.length > 0 ? 'warning' : 'success'}
            subtitle={lowStock.length > 0 ? 'Seuil atteint' : 'OK'}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KpiCard title="Mouvements" value={String(movements.length)} icon={<TrendingUpRoundedIcon color="primary" />} />
        </Grid>
      </Grid>

      <Grid container spacing={2} sx={{ mt: 0 }}>
        <Grid item xs={12} lg={7}>
          <Paper variant="outlined" sx={{ borderRadius: 3, p: 2 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900 }}>
                Stock
              </Typography>
              <TextField
                size="small"
                value={stockQuery}
                onChange={(e) => {
                  setStockQuery(e.target.value);
                  setStockPage(1);
                }}
                placeholder="Rechercher un article…"
                InputProps={{ startAdornment: <SearchRoundedIcon fontSize="small" /> }}
              />
            </Stack>

            <Grid container spacing={2}>
              {stockSlice.map((i: StockItem) => {
                const low = i.availableQty <= i.reorderPoint;
                return (
                  <Grid key={i.id} item xs={12} sm={6}>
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
                              SKU: {i.sku} • {i.category}
                            </Typography>
                          </Box>
                          <Chip
                            label={low ? 'À réappro.' : 'OK'}
                            color={low ? 'warning' : 'success'}
                            variant="outlined"
                            size="small"
                            sx={{ fontWeight: 800 }}
                          />
                        </Stack>

                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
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
                            Détails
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
                  {filteredStock.length} article(s)
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ChevronLeftRoundedIcon />}
                    disabled={safeStockPage <= 1}
                    onClick={() => setStockPage((p) => Math.max(1, p - 1))}
                  >
                    Préc.
                  </Button>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>
                    {safeStockPage} / {stockTotalPages}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    endIcon={<ChevronRightRoundedIcon />}
                    disabled={safeStockPage >= stockTotalPages}
                    onClick={() => setStockPage((p) => Math.min(stockTotalPages, p + 1))}
                  >
                    Suiv.
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Paper variant="outlined" sx={{ borderRadius: 3, p: 2 }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 900 }}>
                Mouvements récents
              </Typography>
              <TextField
                size="small"
                value={mvQuery}
                onChange={(e) => {
                  setMvQuery(e.target.value);
                  setMvPage(1);
                }}
                placeholder="Filtrer…"
                InputProps={{ startAdornment: <SearchRoundedIcon fontSize="small" /> }}
              />
            </Stack>

            <Stack spacing={1.5}>
              {mvSlice.map((m: StockMovement) => (
                <Paper
                  key={m.id}
                  variant="outlined"
                  sx={{
                    borderRadius: 3,
                    p: 1.75,
                    boxShadow: '0 10px 24px rgba(17,24,39,0.06)',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': {
                      transform: 'translateY(-1px)',
                      boxShadow: '0 16px 34px rgba(17,24,39,0.10)',
                    },
                  }}
                >
                  <Stack spacing={0.75}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                      <Box sx={{ minWidth: 0 }}>
                        <Typography sx={{ fontWeight: 900 }} noWrap>
                          {m.itemName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {formatDateTime(m.at)} • {m.actor}
                        </Typography>
                      </Box>
                      {movementChip(m.type)}
                    </Stack>

                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Chip label={`Qté: ${m.qty}`} size="small" variant="outlined" sx={{ fontWeight: 800 }} />
                      {m.reference ? (
                        <Chip label={m.reference} size="small" variant="outlined" sx={{ fontWeight: 800 }} />
                      ) : null}
                    </Stack>
                  </Stack>
                </Paper>
              ))}
            </Stack>

            <Paper variant="outlined" sx={{ mt: 2, borderRadius: 3, p: 1.25 }}>
              <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                <Typography variant="body2" color="text.secondary">
                  {filteredMovements.length} mouvement(s)
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<ChevronLeftRoundedIcon />}
                    disabled={safeMvPage <= 1}
                    onClick={() => setMvPage((p) => Math.max(1, p - 1))}
                  >
                    Préc.
                  </Button>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>
                    {safeMvPage} / {mvTotalPages}
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    endIcon={<ChevronRightRoundedIcon />}
                    disabled={safeMvPage >= mvTotalPages}
                    onClick={() => setMvPage((p) => Math.min(mvTotalPages, p + 1))}
                  >
                    Suiv.
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          </Paper>
        </Grid>
      </Grid>

      <Stack sx={{ mt: 2 }}>
        <Paper variant="outlined" sx={{ borderRadius: 3, p: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>
            Notes d’intégration API
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Les actions "Entrée/Sortie" et la synchronisation temps réel seront branchées sur Laravel (REST + éventuellement websockets).
          </Typography>
        </Paper>
      </Stack>
    </Box>
  );
}
