import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// viteSingleFile puts everything into dist/index.html, so it opens by double-click.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
});
