import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { users } from '../data/mockData';
import { useAuth } from '../state/auth';

type Role = 'employee' | 'manager' | 'admin';

function defaultRedirectForRole(role: Role) {
  if (role === 'admin') return '/admin';
  if (role === 'manager') return '/manager/requests';
  return '/employee';
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginAs } = useAuth();

  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const selected = useMemo(() => users.find((u) => u.id === userId) ?? null, [userId]);

  const from = (location.state as { from?: string } | null)?.from;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        position: 'relative',
        px: { xs: 2, md: 3 },
        py: { xs: 4, md: 5 },
        background: 'radial-gradient(900px 520px at 20% 20%, rgba(255,255,255,0.12), transparent 60%), radial-gradient(1200px 700px at 80% 90%, rgba(0,0,0,0.18), transparent 55%), linear-gradient(135deg, #0B2C44 0%, #0F3D5E 45%, #1F5F8B 120%)',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: { xs: 360, md: 520 },
          height: { xs: 360, md: 520 },
          borderRadius: '50%',
          left: { xs: -140, md: -190 },
          bottom: { xs: -160, md: -220 },
          background: 'rgba(255,255,255,0.10)',
          filter: 'blur(0px)',
          pointerEvents: 'none',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: { xs: 220, md: 320 },
          height: { xs: 220, md: 320 },
          borderRadius: '50%',
          right: { xs: -110, md: -160 },
          top: { xs: -120, md: -170 },
          background: 'rgba(255,255,255,0.08)',
          pointerEvents: 'none',
        },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 980,
          borderRadius: { xs: 5, md: 6 },
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 26px 70px rgba(0,0,0,0.35)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box sx={{ display: 'flex', minHeight: { xs: 'auto', md: 520 } }}>
          <Box
            sx={{
              width: { xs: 0, md: 420 },
              display: { xs: 'none', md: 'block' },
              position: 'relative',
              color: '#FFFFFF',
              background:
                'radial-gradient(520px 520px at 25% 10%, rgba(255,255,255,0.18), transparent 60%), radial-gradient(560px 560px at 85% 80%, rgba(0,0,0,0.14), transparent 62%), linear-gradient(135deg, #0B2C44 0%, #0F3D5E 55%, #1F5F8B 120%)',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                width: 280,
                height: 280,
                borderRadius: '50%',
                left: -120,
                bottom: -120,
                background: 'rgba(255,255,255,0.12)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: 180,
                height: 180,
                borderRadius: '50%',
                left: 160,
                bottom: 40,
                background: 'rgba(255,255,255,0.10)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                width: 120,
                height: 120,
                borderRadius: '50%',
                left: 230,
                top: 300,
                background: 'rgba(255,255,255,0.10)',
              }}
            />

            <Box sx={{ position: 'relative', p: 5 }}>
              <Typography sx={{ fontWeight: 900, letterSpacing: 3, opacity: 0.95 }}>
                WELCOME
              </Typography>
              <Typography variant="body2" sx={{ mt: 1.25, opacity: 0.88, maxWidth: 260, lineHeight: 1.6 }}>
                Connecte-toi pour accéder à ton espace sur GStock.
              </Typography>
              <Box sx={{ mt: 2.5, height: 1, width: 64, bgcolor: 'rgba(255,255,255,0.35)' }} />
              <Typography variant="caption" sx={{ mt: 2.5, display: 'block', opacity: 0.78, maxWidth: 280 }}>
                Employé • Responsable stock • Administrateur
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              bgcolor: '#FFFFFF',
              p: { xs: 3, md: 5 },
              position: 'relative',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                width: 220,
                height: 220,
                borderRadius: '50%',
                right: -110,
                bottom: -110,
                background: 'rgba(15,61,94,0.06)',
              }}
            />

            <Stack spacing={2} sx={{ position: 'relative', maxWidth: 420 }}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 950, color: '#0B2C44' }}>
                  Sign in
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Simulation : choisis un utilisateur pour accéder à son espace.
                </Typography>
              </Box>

              <TextField
                select
                label="Utilisateur"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">Sélectionner...</MenuItem>
                {users.map((u) => (
                  <MenuItem key={u.id} value={u.id}>
                    {u.name} • {u.role} • {u.status}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? 'text' : 'password'}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography variant="caption" sx={{ fontWeight: 900, color: 'text.secondary' }}>
                          {showPassword ? 'HIDE' : 'SHOW'}
                        </Typography>
                        <IconButton
                          edge="end"
                          aria-label="toggle-password-visibility"
                          onClick={() => setShowPassword((v) => !v)}
                        >
                          {showPassword ? (
                            <VisibilityOffRoundedIcon fontSize="small" />
                          ) : (
                            <VisibilityRoundedIcon fontSize="small" />
                          )}
                        </IconButton>
                      </Stack>
                    </InputAdornment>
                  ),
                }}
              />

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <FormControlLabel
                  control={<Checkbox checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />}
                  label={<Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary' }}>Remember me</Typography>}
                />
                <Link
                  component="button"
                  type="button"
                  onClick={() => {
                    void rememberMe;
                  }}
                  underline="hover"
                  sx={{ fontSize: 13, fontWeight: 800, color: 'text.secondary' }}
                >
                  Forgot Password?
                </Link>
              </Stack>

              {selected?.status === 'blocked' ? (
                <Alert severity="warning" variant="outlined">
                  Ce compte est bloqué (démo). Tu peux quand même te connecter pour visualiser.
                </Alert>
              ) : null}

              <Button
                variant="contained"
                disabled={!selected}
                sx={{
                  borderRadius: 1.5,
                  py: 1.2,
                  fontWeight: 900,
                  textTransform: 'none',
                  bgcolor: '#0F3D5E',
                  '&:hover': { bgcolor: '#0B2C44' },
                }}
                onClick={() => {
                  if (!selected) return;
                  loginAs(selected.id);
                  const target = from ?? defaultRedirectForRole(selected.role);
                  navigate(target, { replace: true });
                }}
              >
                Sign in
              </Button>

              <Button
                variant="outlined"
                sx={{
                  borderRadius: 1.5,
                  py: 1.05,
                  fontWeight: 900,
                  textTransform: 'none',
                  borderColor: 'rgba(15,61,94,0.35)',
                  color: '#0F3D5E',
                  '&:hover': { borderColor: 'rgba(15,61,94,0.55)', bgcolor: 'rgba(15,61,94,0.04)' },
                }}
                onClick={() => {
                  void rememberMe;
                }}
              >
                Sign in with other
              </Button>

              <Typography variant="caption" color="text.secondary">
                Prochaine étape : remplacer cette simulation par l’auth Laravel (Sanctum/JWT).
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
