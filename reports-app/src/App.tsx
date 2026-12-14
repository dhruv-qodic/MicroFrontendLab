import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';

import ReportsRoutes from './ReportsRoutes';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '30px' }}>
        <h1>Reports Remote - Standalone Preview</h1>

        <Routes>
          <Route
            path="/reports/*"
            element={<ReportsRoutes />}
          />

          <Route
            path="*"
            element={<Navigate to="/reports" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;