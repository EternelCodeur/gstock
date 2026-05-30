import { NotificationsProvider } from '../state/notifications';
import type { ReactNode } from 'react';
import { AuthProvider } from '../state/auth';

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <NotificationsProvider>{children}</NotificationsProvider>
    </AuthProvider>
  );
}
