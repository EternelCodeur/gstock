import {
  Badge,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Fab,
  Paper,
} from '@mui/material';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import QrCodeScannerRoundedIcon from '@mui/icons-material/QrCodeScannerRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/auth';
import { useAppNotifications } from '../state/notifications';

function homePathForRole(role: 'employee' | 'manager' | 'admin') {
  if (role === 'admin') return '/admin';
  if (role === 'manager') return '/manager/requests';
  return '/employee';
}

function secondTabForRole(role: 'employee' | 'manager' | 'admin') {
  if (role === 'admin') return { key: 'users' as const, label: 'Utilisateurs', to: '/admin/users', icon: <PeopleAltRoundedIcon /> };
  if (role === 'manager') return { key: 'stock' as const, label: 'Stock', to: '/manager/stock', icon: <Inventory2RoundedIcon /> };
  return { key: 'articles' as const, label: 'Articles', to: '/articles', icon: <Inventory2RoundedIcon /> };
}

function fourthTabForRole(role: 'employee' | 'manager' | 'admin') {
  if (role === 'admin') return { key: 'reports' as const, label: 'Rapports', to: '/admin/reports', icon: <BarChartRoundedIcon /> };
  if (role === 'manager') return { key: 'demandes' as const, label: 'Demandes', to: '/manager/requests', icon: <AssignmentRoundedIcon /> };
  return { key: 'demandes' as const, label: 'Demandes', to: '/employee/history', icon: <AssignmentRoundedIcon /> };
}

type NavKey = 'home' | 'articles' | 'users' | 'stock' | 'scan' | 'demandes' | 'reports' | 'profile';

export default function MobileBottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { unreadCount } = useAppNotifications();

  const role = user?.role ?? 'employee';

  const tab2 = useMemo(() => secondTabForRole(role), [role]);
  const tab4 = useMemo(() => fourthTabForRole(role), [role]);

  const activeKey = useMemo<NavKey>(() => {
    const p = location.pathname;
    if (p.startsWith('/articles')) return 'articles';
    if (p.startsWith('/admin/users')) return 'users';
    if (p.startsWith('/manager/stock')) return 'stock';
    if (p.startsWith('/scan')) return 'scan';
    if (p.startsWith('/profile')) return 'profile';

    if (p.startsWith('/admin/reports')) return 'reports';

    if (p.startsWith('/manager/requests') || p.startsWith('/employee/history')) {
      return 'demandes';
    }

    return 'home';
  }, [location.pathname]);

  return (
    <Box
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: (t) => t.zIndex.appBar + 1,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          bgcolor: '#0B2C44',
          borderTopLeftRadius: 18,
          borderTopRightRadius: 18,
          borderTop: '1px solid',
          borderColor: 'divider',
          pb: 0.5,
          pt: 1,
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <Fab
            color="primary"
            aria-label="scan"
            onClick={() => navigate('/scan')}
            sx={{
              position: 'absolute',
              left: '50%',
              top: 0,
              transform: 'translate(-50%, -55%)',
              boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              '&:active': {
                transform: 'translate(-50%, -55%) scale(0.96)',
              },
            }}
          >
            <QrCodeScannerRoundedIcon />
          </Fab>

          <BottomNavigation
            showLabels
            value={activeKey}
            onChange={(_, next: NavKey) => {
              if (next === 'home') navigate(homePathForRole(role));
              if (next === 'articles') navigate('/articles');
              if (next === 'users') navigate('/admin/users');
              if (next === 'stock') navigate('/manager/stock');
              if (next === 'scan') navigate('/scan');
              if (next === 'demandes') navigate(tab4.to);
              if (next === 'reports') navigate('/admin/reports');
              if (next === 'profile') navigate('/profile');
            }}
            sx={{
              bgcolor: 'transparent',
              height: 64,
              px: 1,
              '& .MuiBottomNavigationAction-root': {
                minWidth: 56,
                color: 'rgba(255,255,255,0.62)',
                transition: 'transform 0.2s ease, color 0.2s ease',
              },
              '& .MuiBottomNavigationAction-root.Mui-selected': {
                color: '#3B82F6',
                transform: 'scale(1.04)',
              },
              '& .MuiBottomNavigationAction-label': {
                fontSize: 11,
                fontWeight: 700,
              },
            }}
          >
            <BottomNavigationAction value="home" label="Home" icon={<HomeRoundedIcon />} />
            <BottomNavigationAction value={tab2.key} label={tab2.label} icon={tab2.icon} />

            <BottomNavigationAction
              value="scan"
              label="Scan"
              icon={<Box sx={{ height: 24 }} />}
              sx={{ opacity: 0 }}
              disabled
            />

            <BottomNavigationAction
              value={tab4.key}
              label={tab4.label}
              icon={
                <Badge badgeContent={unreadCount} color="error">
                  {tab4.icon}
                </Badge>
              }
            />
            <BottomNavigationAction value="profile" label="Profil" icon={<PersonRoundedIcon />} />
          </BottomNavigation>
        </Box>
      </Paper>
    </Box>
  );
}
