import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localAdminApi() {
  return {
    name: 'local-admin-api',
    configureServer(server) {
      server.middlewares.use('/api/admin/users', async (req, res, next) => {
        if (!['GET', 'POST', 'PATCH', 'OPTIONS'].includes(req.method)) return next();
        if (req.method !== 'GET' && req.method !== 'OPTIONS') {
          let raw = '';
          for await (const chunk of req) raw += chunk;
          try { req.body = raw ? JSON.parse(raw) : {}; } catch { res.statusCode = 400; return res.end('Invalid JSON'); }
        }
        try { const { default: handler } = await import('./api/admin/users.js'); await handler(req, res); }
        catch { res.statusCode = 500; res.end(JSON.stringify({ error: 'Local admin endpoint failed.' })); }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const key of ['SUPABASE_URL', 'SUPABASE_SECRET_KEY', 'INITIAL_ADMIN_EMAIL', 'PASSWORD_RESET_REDIRECT']) {
    if (env[key]) process.env[key] = env[key];
  }
  return { plugins: [react(), localAdminApi()] };
});
