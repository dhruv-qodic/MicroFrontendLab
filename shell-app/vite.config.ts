
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'shellApp',

      // Register the Asset Remote
      remotes: {
        assetApp: {
          type: 'module',
          name: 'assetApp',
          entry: 'http://localhost:5001/remoteEntry.js',
        },

        employeeApp: {
          type: 'module',
          name: 'employeeApp',
          entry: 'http://localhost:5002/remoteEntry.js',
        },

        reportsApp: {
          type: 'module',
          name: 'reportsApp',
          entry: 'http://localhost:5003/remoteEntry.js',
        },
      },

      // remotes: {
      //   assetApp: {
      //     type: 'module',
      //     name: 'assetApp',
      //     entry: env.VITE_ASSET_REMOTE_URL,
      //   },

      //   employeeApp: {
      //     type: 'module',
      //     name: 'employeeApp',
      //     entry: env.VITE_EMPLOYEE_REMOTE_URL,
      //   },
      // },

      // Shared dependencies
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
    port: 5000,
  },
});
