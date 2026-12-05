import {cp} from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

const copyPortfolioMedia = () => ({
  name: 'copy-portfolio-media',
  apply: 'build' as const,
  async closeBundle() {
    const output = path.resolve(__dirname, 'dist');
    await Promise.all([
      cp(path.resolve(__dirname, 'assets/images'), path.resolve(output, 'assets/images'), {recursive: true}),
      cp(path.resolve(__dirname, 'content'), path.resolve(output, 'content'), {recursive: true}),
    ]);
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), copyPortfolioMedia()],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          admin: path.resolve(__dirname, 'admin.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
