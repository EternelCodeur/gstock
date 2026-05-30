import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material';
import GridViewRoundedIcon from '@mui/icons-material/GridViewRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded';
import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { useAppNotifications } from '../state/notifications';
import { useAuth } from '../state/auth';
import MobileBottomNav from './MobileBottomNav';
import { formatDateTime } from '../utils/format';

type Role = 'employee' | 'manager' | 'admin';

type NavItem = {
  label: string;
  icon: ReactNode;
  to: string;
};

const drawerWidthOpen = 240;
const drawerWidthClosed = 86;

export default function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { unreadCount, items, markRead, markAllRead } = useAppNotifications();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);

  const role = useMemo<Role>(() => user?.role ?? 'employee', [user?.role]);

  const menu = useMemo<NavItem[]>(() => {
    if (role === 'employee') {
      return [
        { label: 'Tableau de bord', icon: <GridViewRoundedIcon />, to: '/employee' },
        { label: 'Demande d’emprunt', icon: <AssignmentRoundedIcon />, to: '/employee/request' },
        { label: 'Historique', icon: <HistoryRoundedIcon />, to: '/employee/history' },
      ];
    }

    if (role === 'manager') {
      return [
        { label: 'Demandes à valider', icon: <AssignmentTurnedInRoundedIcon />, to: '/manager/requests' },
        { label: 'Validation des retours', icon: <ReplayRoundedIcon />, to: '/manager/returns' },
        { label: 'Stock & mouvements', icon: <Inventory2RoundedIcon />, to: '/manager/stock' },
      ];
    }

    return [
      { label: 'Dashboard global', icon: <GridViewRoundedIcon />, to: '/admin' },
      { label: 'Utilisateurs', icon: <PeopleAltRoundedIcon />, to: '/admin/users' },
      { label: 'Rapports & sanctions', icon: <BarChartRoundedIcon />, to: '/admin/reports' },
    ];
  }, [role]);

  const title = useMemo(() => {
    const match = menu.find((m: NavItem) => location.pathname === m.to);
    return match?.label ?? 'GStock';
  }, [location.pathname, menu]);

  const recentNotifs = useMemo(() => items.slice(0, 6), [items]);
  const notifOpen = Boolean(notifAnchorEl);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Box
        component="aside"
        sx={{
          width: sidebarOpen ? drawerWidthOpen : drawerWidthClosed,
          flexShrink: 0,
          borderRight: '1px solid',
          borderColor: 'divider',
          bgcolor: 'secondary.main',
          color: '#FFFFFF',
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: { xs: 'none', md: 'block' },
          transition: 'width 0.25s ease',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ px: sidebarOpen ? 2.5 : 1.25, py: 2.25, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: 'rgba(255,255,255,0.14)',
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
            }}
          >
            <Typography sx={{ fontWeight: 900 }}>G</Typography>
          </Box>

          {sidebarOpen ? (
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="h6" sx={{ letterSpacing: 0.2 }} noWrap>
                GStock
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)' }} noWrap>
                Gestion de stock
              </Typography>
            </Box>
          ) : null}

          <IconButton
            aria-label="toggle-sidebar"
            onClick={() => setSidebarOpen((v) => !v)}
            sx={{
              ml: 'auto',
              color: 'rgba(255,255,255,0.86)',
              border: '1px solid rgba(255,255,255,0.18)',
              width: 24,
              height: 24,
              borderRadius: 2,
              transition: 'transform 0.2s ease',
              '&:active': { transform: 'scale(0.96)' },
            }}
          >
            {sidebarOpen ? <ChevronLeftRoundedIcon fontSize="small" /> : <ChevronRightRoundedIcon fontSize="small" />}
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ px: 1, py: 1 }}>
          {menu.map((item) => (
            <Tooltip key={item.to} title={sidebarOpen ? '' : item.label} placement="right" arrow>
              <ListItemButton
                selected={location.pathname === item.to}
                onClick={() => navigate(item.to)}
                sx={{
                  borderRadius: 2,
                  mx: 1,
                  my: 0.5,
                  px: sidebarOpen ? 1.25 : 1,
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  color: 'rgba(255,255,255,0.86)',
                  '& .MuiListItemIcon-root': { color: 'rgba(255,255,255,0.86)' },
                  '&:hover': {
                    bgcolor: 'secondary.light',
                  },
                  '&.Mui-selected': {
                    bgcolor: 'secondary.dark',
                    color: '#FFFFFF',
                    '& .MuiListItemIcon-root': { color: '#FFFFFF' },
                  },
                  '&.Mui-selected:hover': {
                    bgcolor: 'secondary.dark',
                  },
                  transition: 'transform 0.2s ease',
                  '&:active': { transform: 'scale(0.98)' },
                }}
              >
                <ListItemIcon sx={{ minWidth: sidebarOpen ? 40 : 0, justifyContent: 'center' }}>
                  {item.icon}
                </ListItemIcon>
                {sidebarOpen ? (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ fontWeight: 700, fontSize: 14.5 }}
                  />
                ) : null}
              </ListItemButton>
            </Tooltip>
          ))}
        </List>
      </Box>

      <Box component="main" sx={{ flex: 1, bgcolor: 'background.default' }}>
        <AppBar
          position="sticky"
          elevation={0}
          color="transparent"
          sx={{ borderBottom: '1px solid', borderColor: 'divider', backdropFilter: 'blur(8px)' }}
        >
          <Toolbar sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{ display: { xs: 'none', md: 'block' }, width: 360 }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Rechercher ......."
                InputProps={{
                  startAdornment: <SearchRoundedIcon fontSize="small" />,
                }}
              />
            </Box>

            <Box sx={{ flex: 1 }}>
            </Box>

            <IconButton
              aria-label="notifications"
              color="primary"
              onClick={(e) => setNotifAnchorEl(e.currentTarget)}
            >
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsRoundedIcon />
              </Badge>
            </IconButton>

            <Menu
              anchorEl={notifAnchorEl}
              open={notifOpen}
              onClose={() => setNotifAnchorEl(null)}
              PaperProps={{
                sx: {
                  width: 380,
                  maxWidth: '92vw',
                  borderRadius: 3,
                  overflow: 'hidden',
                },
              }}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 900 }} noWrap>
                    Notifications
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {unreadCount} non lue(s)
                  </Typography>
                </Box>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<DoneAllRoundedIcon />}
                  disabled={unreadCount === 0}
                  onClick={() => markAllRead()}
                >
                  Tout lire
                </Button>
              </Box>
              <Divider />

              {recentNotifs.length === 0 ? (
                <Box sx={{ px: 2, py: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Aucune notification.
                  </Typography>
                </Box>
              ) : (
                recentNotifs.map((n) => (
                  <MenuItem
                    key={n.id}
                    onClick={() => {
                      if (!n.read) markRead(n.id);
                    }}
                    sx={{
                      py: 1.25,
                      alignItems: 'flex-start',
                      gap: 1.25,
                      whiteSpace: 'normal',
                    }}
                  >
                    <Box
                      sx={{
                        mt: 0.65,
                        width: 10,
                        height: 10,
                        borderRadius: 99,
                        bgcolor:
                          n.severity === 'success'
                            ? 'success.main'
                            : n.severity === 'warning'
                              ? 'warning.main'
                              : n.severity === 'error'
                                ? 'error.main'
                                : 'info.main',
                        opacity: n.read ? 0.35 : 1,
                        flexShrink: 0,
                      }}
                    />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
                        <Typography sx={{ fontWeight: n.read ? 800 : 950 }} noWrap>
                          {n.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" noWrap>
                          {formatDateTime(n.createdAt)}
                        </Typography>
                      </Stack>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          mt: 0.25,
                        }}
                      >
                        {n.message}
                      </Typography>
                      {!n.read ? (
                        <Typography variant="caption" sx={{ mt: 0.5, display: 'block', fontWeight: 900, color: 'primary.main' }}>
                          Marquer comme lu
                        </Typography>
                      ) : null}
                    </Box>
                  </MenuItem>
                ))
              )}

              <Divider />
              <Box sx={{ px: 2, py: 1.25, display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => {
                    setNotifAnchorEl(null);
                    navigate('/notifications');
                  }}
                >
                  Voir plus
                </Button>
              </Box>
            </Menu>

            <IconButton
              aria-label="profile"
              color="primary"
              onClick={() => navigate('/profile')}
              sx={{ display: { xs: 'none', md: 'inline-flex' } }}
            >
              <Avatar sx={{ width: 28, height: 28, bgcolor: 'secondary.main' }}>
                {(user?.name?.[0] ?? 'U').toUpperCase()}
              </Avatar>
            </IconButton>

            <IconButton
              aria-label="logout"
              color="primary"
              onClick={() => {
                logout();
                navigate('/login');
              }}
            >
              <LogoutRoundedIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: { xs: 2, md: 3 }, pb: { xs: 12, md: 3 } }}>
          <Outlet />
        </Box>

        <MobileBottomNav />
      </Box>
    </Box>
  );
}
