import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync } from 'node:fs';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const codespaceHost = process.env.CODESPACES === 'true' &&
    process.env.CODESPACE_NAME && process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN
    ? `${process.env.CODESPACE_NAME}-5173.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
    : undefined;
  return {
    plugins: [react()],
    define: {
      __PHOTO_FILES__: JSON.stringify(
        readdirSync(new URL('./public/assets/', import.meta.url)).filter(name => name.endsWith('.jpg'))
      ),
    },
    server: {
      allowedHosts: codespaceHost ? [codespaceHost] : [],
      proxy: env.LOCAL_SUPABASE_PROXY_TARGET ? {
        '/functions/v1/submit-request': {
          target: env.LOCAL_SUPABASE_PROXY_TARGET,
          changeOrigin: false,
        },
      } : undefined,
    },
  };
});
