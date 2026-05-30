import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { users, type User } from '../data/mockData';

export type AuthUser = Pick<User, 'id' | 'name' | 'email' | 'role' | 'status' | 'lateReturns'>;

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loginAs: (userId: string) => void;
  logout: () => void;
};

const STORAGE_KEY = 'gstock.auth.userId';

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const storedId = localStorage.getItem(STORAGE_KEY);
    if (!storedId) return;
    const u = users.find((x) => x.id === storedId) ?? null;
    setUser(u);
  }, []);

  const value = useMemo<AuthContextValue>(() => {
    return {
      user,
      isAuthenticated: user != null,
      loginAs: (userId: string) => {
        const u = users.find((x) => x.id === userId) ?? null;
        if (!u) return;
        localStorage.setItem(STORAGE_KEY, u.id);
        setUser(u);
      },
      logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        setUser(null);
      },
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    return {
      user: null,
      isAuthenticated: false,
      loginAs: () => undefined,
      logout: () => undefined,
    } satisfies AuthContextValue;
  }
  return ctx;
}
