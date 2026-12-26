import { createApp } from './app.js';
import { openDatabase } from './database.js';

const host = process.env.HOST || '127.0.0.1';
const rawPort = process.env.PORT;
const port = rawPort !== undefined && rawPort !== '' ? Number(rawPort) : 3000;

if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new RangeError(`Invalid PORT value: ${rawPort}`);
}

const db = openDatabase();
const server = createApp(db).listen(port, host, () => {
  const address = server.address();
  const activePort = typeof address === 'object' && address ? address.port : port;
  console.log(`Service Providers running at http://${host}:${activePort}`);
});

function shutdown() {
  server.close(() => {
    db.close();
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
