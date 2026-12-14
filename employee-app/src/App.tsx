import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';

import EmployeeRoutes from './EmployeeRoutes';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '30px' }}>
        <h1>Employee Remote - Standalone Preview</h1>

        <Routes>
          <Route
            path="/employees/*"
            element={<EmployeeRoutes />}
          />

          <Route
            path="*"
            element={<Navigate to="/employees" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;