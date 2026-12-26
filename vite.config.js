import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';

export default defineConfig({
  plugins: [react()],
  define: {
    __PHOTO_FILES__: JSON.stringify(
      readdirSync(new URL('./public/assets/', import.meta.url)).filter(name => name.endsWith('.jpg'))
    ),
  },
});
