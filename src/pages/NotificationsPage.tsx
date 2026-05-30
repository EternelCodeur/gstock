import { Box, Button, Chip, Divider, Paper, Stack, Typography } from '@mui/material';
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded';
import MarkEmailReadRoundedIcon from '@mui/icons-material/MarkEmailReadRounded';
import SectionHeader from '../components/SectionHeader';
import { useAppNotifications } from '../state/notifications';
import { formatDateTime } from '../utils/format';

export default function NotificationsPage() {
  const { items, unreadCount, markRead, markAllRead } = useAppNotifications();

  return (
    <Box>
      <SectionHeader
        title="Notifications"
        subtitle="Toutes les notifications"
        right={
          <Button
            variant="outlined"
            startIcon={<DoneAllRoundedIcon />}
            disabled={unreadCount === 0}
            onClick={() => markAllRead()}
          >
            Tout marquer comme lu
          </Button>
        }
      />

      <Paper variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
        {items.length === 0 ? (
          <Box sx={{ p: 2.5 }}>
            <Typography variant="body2" color="text.secondary">
              Aucune notification.
            </Typography>
          </Box>
        ) : (
          <Stack divider={<Divider />}>
            {items.map((n) => (
              <Box key={n.id} sx={{ p: 2 }}>
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <Box
                    sx={{
                      mt: 0.9,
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
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                      <Typography sx={{ fontWeight: n.read ? 800 : 950 }} noWrap>
                        {n.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {formatDateTime(n.createdAt)}
                      </Typography>
                    </Stack>

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {n.message}
                    </Typography>

                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1.25 }}>
                      <Chip
                        size="small"
                        variant="outlined"
                        label={n.read ? 'Lue' : 'Non lue'}
                        color={n.read ? 'default' : 'primary'}
                        sx={{ fontWeight: 800 }}
                      />

                      {!n.read ? (
                        <Button
                          size="small"
                          variant="contained"
                          startIcon={<MarkEmailReadRoundedIcon />}
                          onClick={() => markRead(n.id)}
                        >
                          Marquer comme lu
                        </Button>
                      ) : null}
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        )}
      </Paper>
    </Box>
  );
}
