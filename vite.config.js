const path = require('path');
const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');

// https://vitejs.dev/config/
module.exports = defineConfig(({ mode }) => {
  // Load any environment-specific setup or globals.
  require("./src/vite-env");
  // Initialize plugin list. React SWC gives faster TS/JSX compilation.
  return {
    plugins: [
      react(),
      mode === 'production' && removeConsole(),
    ].filter(Boolean),

    resolve: {
      alias: {
        '@tailwindConfig': path.resolve(__dirname, 'tailwind.config.js'),
      },
    },

    optimizeDeps: {
      include: ['@tailwindConfig'],
    },

    build: {
      commonjsOptions: {
        transformMixedEsModules: true,
      },
    },

    server: {
      host: true,
      strictPort: true,
      port: 8080,
    },
  };
});