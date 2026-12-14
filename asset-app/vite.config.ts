
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'assetApp',
      filename: 'remoteEntry.js',

      // Components available to other applications


      exposes: {
        './AssetList': './src/components/AssetList.tsx',
        './AssetDetails': './src/components/AssetDetails.tsx',
        './AssetStatistics': './src/components/AssetStatistics.tsx',
        './AssetRoutes': './src/AssetRoutes.tsx',
      },



      // Share React dependencies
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
    port: 5001,
    strictPort: true,
    cors: true,
  },
});
