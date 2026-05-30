import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SectionHeader from '../../components/SectionHeader';
import { stockItems } from '../../data/mockData';

const schema = z.object({
  itemId: z.string().min(1, 'Sélectionne un article'),
  qty: z.coerce.number().int().positive('Quantité invalide'),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function EmployeeBorrowRequestPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { itemId: '', qty: 1, note: '' },
  });

  const itemId = watch('itemId');
  const qty = watch('qty');
  const selected = useMemo(() => stockItems.find((i) => i.id === itemId) ?? null, [itemId]);

  const exceedStock = selected ? qty > selected.availableQty : false;

  const onSubmit = (values: FormValues) => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      reset({ itemId: '', qty: 1, note: '' });
    }, 900);

    void values;
  };

  return (
    <Box>
      <SectionHeader
        title="Demande d’emprunt"
        subtitle="Sélectionne un article, indique la quantité souhaitée, et soumets la demande."
      />

      <Grid container spacing={2}>
        <Grid item xs={12} lg={7}>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
            <Stack spacing={2}>
              {selected && exceedStock ? (
                <Alert severity="warning" variant="outlined">
                  Quantité demandée supérieure au stock disponible ({selected.availableQty}).
                </Alert>
              ) : null}

              <TextField
                label="Article"
                select
                fullWidth
                error={!!errors.itemId}
                helperText={errors.itemId?.message}
                {...register('itemId')}
              >
                <MenuItem value="">Sélectionner...</MenuItem>
                {stockItems.map((i) => (
                  <MenuItem key={i.id} value={i.id}>
                    {i.name} • Stock: {i.availableQty} {i.unit}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Quantité souhaitée"
                type="number"
                fullWidth
                error={!!errors.qty || exceedStock}
                helperText={errors.qty?.message ?? (exceedStock ? 'Ajuste la quantité ou contacte le responsable.' : ' ')}
                inputProps={{ min: 1 }}
                {...register('qty')}
              />

              <TextField label="Note (optionnel)" fullWidth multiline minRows={3} {...register('note')} />

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={() => reset({ itemId: '', qty: 1, note: '' })}
                  disabled={submitted}
                >
                  Réinitialiser
                </Button>
                <Button
                  variant="contained"
                  startIcon={<SendRoundedIcon />}
                  onClick={handleSubmit(onSubmit)}
                  disabled={submitted || exceedStock}
                >
                  Soumettre
                </Button>
              </Stack>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 900, mb: 1 }}>
              Détails de l’article
            </Typography>
            {selected ? (
              <Stack spacing={0.75}>
                <Typography sx={{ fontWeight: 900 }}>{selected.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  SKU: {selected.sku}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Catégorie: {selected.category}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Stock dispo: {selected.availableQty} {selected.unit}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Seuil réassort: {selected.reorderPoint}
                </Typography>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Sélectionne un article pour afficher les informations.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
