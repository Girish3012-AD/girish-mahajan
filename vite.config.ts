import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Uses '/MyPortfolio/' when built inside GitHub Actions for GitHub Pages subpath hosting,
// and './' for local/preview builds so assets always resolve cleanly.
const base = process.env.GITHUB_PAGES === 'true' ? '/MyPortfolio/' : './';

export default defineConfig({
  appType: 'spa',
  base,
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
