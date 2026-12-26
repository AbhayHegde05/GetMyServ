import express from 'express';
import { fileURLToPath } from 'node:url';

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

  app.use(express.static(fileURLToPath(new URL('./dist', import.meta.url))));
  return app;
}
