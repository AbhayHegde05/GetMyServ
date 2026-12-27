import express from 'express';
import { fileURLToPath } from 'node:url';

const distDir = fileURLToPath(new URL('./dist', import.meta.url));
const distIndex = fileURLToPath(new URL('./dist/index.html', import.meta.url));

export function createApp(db) {
  const app = express();
  app.disable('x-powered-by');
  const listProviders = db.prepare('SELECT * FROM providers ORDER BY id');

  app.get('/api/providers', (_req, res) => {
    res.json(listProviders.all());
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Unknown endpoint' });
  });

  app.use(express.static(distDir));

  // Serve the SPA for unavailable non-API page routes with HTTP 404
  // so users see the custom GetMyServ "Page not available" view instead of "Cannot GET".
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    if (req.path.startsWith('/assets/')) {
      return res.status(404).type('text/plain').send('Asset not found');
    }
    res.status(404).sendFile(distIndex);
  });

  return app;
}
