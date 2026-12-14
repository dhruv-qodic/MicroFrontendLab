
import { BrowserRouter } from 'react-router-dom';
import AssetRoutes from './AssetRoutes';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '30px' }}>
        <h1>Asset Remote - Standalone Preview</h1>
        <AssetRoutes />
      </div>
    </BrowserRouter>
  );
}

export default App;
