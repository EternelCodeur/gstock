import { Navigate, Route, Routes } from 'react-router-dom';
import EmployeeDashboardPage from './pages/employee/EmployeeDashboardPage';
import EmployeeBorrowRequestPage from './pages/employee/EmployeeBorrowRequestPage';
import EmployeeHistoryPage from './pages/employee/EmployeeHistoryPage';
import ManagerRequestsPage from './pages/manager/ManagerRequestsPage';
import ManagerReturnsPage from './pages/manager/ManagerReturnsPage';
import ManagerStockPage from './pages/manager/ManagerStockPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AppShell from './layout/AppShell';
import LoginPage from './pages/LoginPage';
import RequireAuth from './routes/RequireAuth';
import RequireRole from './routes/RequireRole';
import ArticlesPage from './pages/ArticlesPage';
import ScanQrPage from './pages/ScanQrPage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/employee" replace />} />

        <Route
          path="/articles"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <ArticlesPage />
            </RequireRole>
          }
        />
        <Route
          path="/scan"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <ScanQrPage />
            </RequireRole>
          }
        />
        <Route
          path="/profile"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <ProfilePage />
            </RequireRole>
          }
        />

        <Route
          path="/notifications"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <NotificationsPage />
            </RequireRole>
          }
        />

        <Route
          path="/employee"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <EmployeeDashboardPage />
            </RequireRole>
          }
        />
        <Route
          path="/employee/request"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <EmployeeBorrowRequestPage />
            </RequireRole>
          }
        />
        <Route
          path="/employee/history"
          element={
            <RequireRole allow={['employee', 'manager', 'admin']}>
              <EmployeeHistoryPage />
            </RequireRole>
          }
        />

        <Route
          path="/manager/requests"
          element={
            <RequireRole allow={['manager', 'admin']}>
              <ManagerRequestsPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/returns"
          element={
            <RequireRole allow={['manager', 'admin']}>
              <ManagerReturnsPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/stock"
          element={
            <RequireRole allow={['manager', 'admin']}>
              <ManagerStockPage />
            </RequireRole>
          }
        />

        <Route
          path="/admin"
          element={
            <RequireRole allow={['admin']}>
              <AdminDashboardPage />
            </RequireRole>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RequireRole allow={['admin']}>
              <AdminUsersPage />
            </RequireRole>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <RequireRole allow={['admin']}>
              <AdminReportsPage />
            </RequireRole>
          }
        />

        <Route path="*" element={<Navigate to="/employee" replace />} />
      </Route>
    </Routes>
  );
}
