import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from 'react-router-dom';

import { lazy, Suspense } from 'react';
import { useAppStore, type Employee } from '@microfrontend/shared-store';

import RemoteErrorBoundary from './RemoteErrorBoundary';
import MainLayout from './component/MainLayout';

const AssetRoutes = lazy(
  () => import('assetApp/AssetRoutes')
);

const EmployeeRoutes = lazy(
  () => import('employeeApp/EmployeeRoutes')
);

const ReportsRoutes = lazy(
  () => import('reportsApp/ReportsRoutes')
);

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome to MicroFrontendLab!</p>
    </div>
  );
}

function NotFound() {
  return <h2>Page Not Found</h2>;
}

function ShellRoutes() {
  const navigate = useNavigate();
  const setSelectedEmployee = useAppStore(
    (state) => state.setSelectedEmployee
  );

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee);
    navigate(`/assets?employeeId=${employee.id}`);
  };

  return (
    <RemoteErrorBoundary>
      <Suspense fallback={<p>Loading application...</p>}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/assets/*"
              element={<AssetRoutes userRole="ADMIN" />}
            />

            <Route
              path="/employees/*"
              element={
                <EmployeeRoutes onEmployeeSelect={handleEmployeeSelect} />
              }
            />

            <Route
              path="/reports/*"
              element={<ReportsRoutes />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />
          </Route>
        </Routes>
      </Suspense>
    </RemoteErrorBoundary>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShellRoutes />
    </BrowserRouter>
  );
}