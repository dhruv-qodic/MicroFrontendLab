
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      federation({
        name: 'shellApp',
        remotes: {
          assetApp: {
            type: 'module',
            name: 'assetApp',
            entry: env.VITE_ASSET_REMOTE_URL,
          },
          employeeApp: {
            type: 'module',
            name: 'employeeApp',
            entry: env.VITE_EMPLOYEE_REMOTE_URL,
          },
          reportsApp: {
            type: 'module',
            name: 'reportsApp',
            entry: env.VITE_REPORTS_REMOTE_URL,
          },
        },
        shared: {
          react: { singleton: true },
          'react-dom': { singleton: true },
          'react-router-dom': { singleton: true },
          zustand: { singleton: true },
          '@microfrontend/shared-store': { singleton: true },
        },
      }),
    ],
    server: {
      port: 5000,
      strictPort: true,
      cors: true,
    },
  };
});
