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

  const inputFieldSx = {
    '& .MuiOutlinedInput-root': {
      bgcolor: { xs: 'rgba(255,255,255,0.10)', md: '#F5F7FA' },
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: { xs: 'rgba(255,255,255,0.28)', md: 'rgba(15,61,94,0.20)' },
      },
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: { xs: 'rgba(255,255,255,0.42)', md: 'rgba(15,61,94,0.34)' },
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: { xs: 'rgba(255,255,255,0.70)', md: '#2563EB' },
        borderWidth: 2,
      },
      '& .MuiInputAdornment-root': {
        color: { xs: 'rgba(255,255,255,0.78)', md: 'rgba(17,24,39,0.64)' },
      },
      '& .MuiInputBase-input': {
        color: { xs: '#FFFFFF', md: 'inherit' },
      },
    },
    '& .MuiInputLabel-root': {
      color: { xs: 'rgba(255,255,255,0.78)', md: 'text.secondary' },
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: { xs: '#FFFFFF', md: '#2563EB' },
    },
  };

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
          bgcolor: { xs: 'transparent', md: '#FFFFFF' },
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

            <Box sx={{ position: 'relative', m: 8, textAlign: 'justify' }}>
              <Typography sx={{ fontWeight: 950, letterSpacing: 3.5, opacity: 0.95, fontSize: 20 }}>
                BIENVENUE
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 1.5,
                  opacity: 0.9,
                  maxWidth: 320,
                  lineHeight: 1.7,
                  fontSize: 14.5,
                  mx: 'auto',
                }}
              >
                Connecte-toi pour accéder à ton espace sur GStock.
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 1.5,
                  opacity: 0.9,
                  maxWidth: 320,
                  lineHeight: 1.7,
                  fontSize: 12.5,
                  mx: 'auto',
                }}
              >
                Accédez à votre plateforme de gestion de stock en toute simplicité et sécurité.
                Suivez vos articles en temps réel, gérez les entrées et sorties, et contrôlez les demandes d’emprunt en toute transparence.

                Connectez-vous pour continuer et garder le contrôle total sur votre inventaire.
              </Typography>
              <Box sx={{ mt: 3, height: 1, width: 84, bgcolor: 'rgba(255,255,255,0.35)', mx: 'auto' }} />
              <Typography
                variant="caption"
                sx={{ mt: 2.75, display: 'block', opacity: 0.62, maxWidth: 320, fontSize: 11.5, mx: 'auto' }}
              >
                Efficacité • Traçabilité • Sécurité
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              flex: 1,
              bgcolor: { xs: 'rgba(255,255,255,0.10)', md: '#FFFFFF' },
              p: { xs: 3, md: 5 },
              position: 'relative',
              backdropFilter: { xs: 'blur(14px)', md: 'none' },
              borderLeft: { xs: 'none', md: '1px solid rgba(15,61,94,0.06)' },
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
                background: { xs: 'rgba(255,255,255,0.10)', md: 'rgba(15,61,94,0.06)' },
              }}
            />

            <Stack spacing={2} sx={{ position: 'relative' }}>
              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 950,
                    textAlign: 'center',
                    color: { xs: '#FFFFFF', md: '#0B2C44' },
                  }}
                >
                  Connexion
                </Typography>
              </Box>

              <TextField
                select
                label="Utilisateur"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                fullWidth
                sx={inputFieldSx}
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
                sx={[
                  inputFieldSx,
                  {
                    '& .MuiOutlinedInput-root': {
                      bgcolor: { xs: '#F5F7FA', md: '#F5F7FA' },
                      backgroundColor: '#F5F7FA !important',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: { xs: 'rgba(15,61,94,0.20)', md: 'rgba(15,61,94,0.20)' },
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: { xs: 'rgba(15,61,94,0.34)', md: 'rgba(15,61,94,0.34)' },
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: { xs: '#2563EB', md: '#2563EB' },
                      },
                      '& .MuiInputAdornment-root': {
                        color: { xs: 'rgba(17,24,39,0.64)', md: 'rgba(17,24,39,0.64)' },
                      },
                      '& .MuiInputBase-input': {
                        color: { xs: '#111827', md: 'inherit' },
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: { xs: 'rgba(17,24,39,0.70)', md: 'text.secondary' },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: { xs: '#2563EB', md: '#2563EB' },
                    },
                  },
                ]}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockRoundedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <Stack direction="row" spacing={0.5} alignItems="center">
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
                  label={
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: { xs: 'rgba(255,255,255,0.90)', md: 'text.secondary' },
                      }}
                    >
                      Remember me
                    </Typography>
                  }
                />
                <Link
                  component="button"
                  type="button"
                  onClick={() => {
                    void rememberMe;
                  }}
                  underline="hover"
                  sx={{
                    fontSize: 13,
                    fontWeight: 800,
                    color: { xs: 'rgba(255, 255, 255, 0.92)', md: 'text.secondary' },
                  }}
                >
                  Mot de passe oublié ?
                </Link>
              </Stack>

              {selected?.status === 'blocked' ? (
                <Alert
                  severity="warning"
                  variant="outlined"
                  sx={{
                    bgcolor: { xs: 'rgba(255,255,255,0.10)', md: 'transparent' },
                    borderColor: { xs: 'rgba(255,255,255,0.30)', md: 'divider' },
                    color: { xs: '#FFFFFF', md: 'inherit' },
                    '& .MuiAlert-icon': {
                      color: { xs: 'rgba(255,255,255,0.88)', md: 'inherit' },
                    },
                  }}
                >
                  Ce compte est bloqué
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
            </Stack>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
