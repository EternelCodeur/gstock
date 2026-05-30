import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type AppNotification = {
  id: string;
  severity: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
};

type NotificationsContextValue = {
  items: AppNotification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
  push: (n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
};

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

function nowIso() {
  return new Date().toISOString();
}

function randomId() {
  return Math.random().toString(16).slice(2);
}

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<AppNotification[]>([
    {
      id: randomId(),
      severity: 'warning',
      title: 'Stock faible',
      message: 'Cartons 50x40 : seuil atteint (reste 8 unités).',
      createdAt: nowIso(),
      read: false,
    },
    {
      id: randomId(),
      severity: 'error',
      title: 'Retard détecté',
      message: '2 emprunts dépassent la date de retour prévue.',
      createdAt: nowIso(),
      read: false,
    },
  ]);

  const value = useMemo<NotificationsContextValue>(() => {
    return {
      items,
      unreadCount: items.filter((i) => !i.read).length,
      markRead: (id) => setItems((prev) => prev.map((p) => (p.id === id ? { ...p, read: true } : p))),
      markAllRead: () => setItems((prev) => prev.map((p) => ({ ...p, read: true }))),
      push: (n) =>
        setItems((prev) => [
          {
            id: randomId(),
            createdAt: nowIso(),
            read: false,
            ...n,
          },
          ...prev,
        ]),
    };
  }, [items]);

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useAppNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    return {
      items: [],
      unreadCount: 0,
      markRead: () => undefined,
      markAllRead: () => undefined,
      push: () => undefined,
    } satisfies NotificationsContextValue;
  }
  return ctx;
}
