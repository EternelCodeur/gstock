import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import SectionHeader from '../components/SectionHeader';
import { useAuth } from '../state/auth';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box>
      <SectionHeader title="Profil" subtitle="Compte utilisateur et actions" />

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
        <Stack spacing={1}>
          <Typography sx={{ fontWeight: 900 }}>{user?.name ?? 'Utilisateur'}</Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.email ?? '-'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Rôle: {user?.role ?? '-'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Statut: {user?.status ?? '-'}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ pt: 1 }}>
            <Button
              variant="outlined"
              startIcon={<LogoutRoundedIcon />}
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              Déconnexion
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
