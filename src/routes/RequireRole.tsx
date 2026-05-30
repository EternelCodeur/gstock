import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from '../state/auth';

type Role = 'employee' | 'manager' | 'admin';

export default function RequireRole({ allow, children }: { allow: Role[]; children: ReactNode }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (!allow.includes(user.role)) {
    const fallback = user.role === 'admin' ? '/admin' : user.role === 'manager' ? '/manager/requests' : '/employee';
    return <Navigate to={fallback} replace />;
  }

  return <>{children}</>;
}
