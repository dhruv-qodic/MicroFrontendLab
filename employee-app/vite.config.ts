import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),

    federation({
      name: 'employeeApp',
      filename: 'remoteEntry.js',

      exposes: {
        './EmployeeRoutes': './src/EmployeeRoutes.tsx',
      },

      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router-dom': { singleton: true },
        zustand: {
          singleton: true,
        },
        '@microfrontend/shared-store': {
          singleton: true,
        },
      },
    }),
  ],

  server: {
    port: 5002,
    strictPort: true,
    cors: true,
  },
});