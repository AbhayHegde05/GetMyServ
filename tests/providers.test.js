import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { createApp } from '../app.js';
import { openDatabase } from '../database.js';
import { filterProviders, sortProviders } from '../src/filter.js';
import { readSavedIds, writeSavedIds, hasSeenSplash, markSplashSeen } from '../src/storage.js';

function createMemoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); }
  };
}

function createBlockedStorage() {
  return {
    getItem: () => { throw new Error('Storage blocked'); },
    setItem: () => { throw new Error('Storage blocked'); }
  };
}

test('GET /api/providers returns 10 distinct ordered providers and bad routes return JSON 404', async (t) => {
  const db = openDatabase();
  const server = createApp(db).listen(0, '127.0.0.1');
  t.after(() => {
    server.close();
    db.close();
  });
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;

  const res = await fetch(`${base}/api/providers`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /application\/json/);

  const data = await res.json();
  assert.ok(Array.isArray(data));
  assert.equal(data.length, 10);
  assert.equal(new Set(data.map((p) => p.id)).size, 10);
  assert.deepEqual(data.map((p) => p.id), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  for (const row of data) {
    assert.ok(Number.isInteger(row.id) && row.id > 0);
    assert.ok(typeof row.name === 'string' && row.name.trim().length > 0);
    assert.ok(typeof row.category === 'string' && row.category.trim().length > 0);
    assert.ok(typeof row.city === 'string' && row.city.trim().length > 0);
    assert.ok(typeof row.description === 'string' && row.description.trim().length > 0);
    assert.ok(typeof row.rating === 'number' && row.rating >= 0 && row.rating <= 5);
    assert.ok(Number.isInteger(row.reviews) && row.reviews >= 0);
    assert.ok(Number.isInteger(row.price) && row.price > 0);
  }

  const missing = await fetch(`${base}/api/missing`);
  assert.equal(missing.status, 404);
  assert.deepEqual(await missing.json(), { error: 'Unknown endpoint' });
});

test('the grouping query counts every sample provider once', () => {
  const db = openDatabase();
  const sql = readFileSync(new URL('../sql/providers-by-city.sql', import.meta.url), 'utf8');
  const rows = db.prepare(sql).all();
  const apiCount = db.prepare('SELECT COUNT(*) AS total FROM providers').get().total;
  db.close();

  const counts = rows.map((row) => [row.city, row.provider_count]);
  assert.deepEqual(counts, [
    ['Bengaluru', 4],
    ['Mysuru', 3],
    ['Hubballi', 2],
    ['Mangaluru', 1]
  ]);
  const sum = rows.reduce((acc, row) => acc + row.provider_count, 0);
  assert.equal(sum, apiCount);
});

test('search works together with category and does not mutate the original array', () => {
  const db = openDatabase();
  const rows = db.prepare('SELECT * FROM providers ORDER BY id').all();
  db.close();

  rows.forEach((row) => Object.freeze(row));
  Object.freeze(rows);
  const originalIds = rows.map((r) => r.id);

  const names = (search, category) => filterProviders(rows, search, category).map((p) => p.name);
  assert.deepEqual(names('spark'), ['Spark & Shine']);
  assert.deepEqual(names('Mysuru', 'Cleaning'), ['Fresh Floor']);
  assert.deepEqual(names('Mysuru', 'Plumbing'), []);
  assert.deepEqual(names('plumb'), ['BlueDrop', 'Flow Fix']);
  assert.deepEqual(names('zzzx', 'Cleaning'), []);
  assert.equal(names('', '').length, 10);
  assert.equal(names('', 'Cleaning').length, 2);

  const byRating = sortProviders(rows, 'rating');
  assert.equal(byRating[0].rating, 4.9);
  assert.equal(byRating[byRating.length - 1].rating, 4.6);

  const byPrice = sortProviders(rows, 'price');
  assert.equal(byPrice[0].name, 'Switch On');
  assert.equal(byPrice[0].price, 199);
  assert.equal(byPrice[byPrice.length - 1].name, 'Colour Nest');
  assert.equal(byPrice[byPrice.length - 1].price, 999);

  assert.deepEqual(sortProviders(rows, 'default').map((r) => r.id), originalIds);
  assert.deepEqual(rows.map((r) => r.id), originalIds);
});

test('BUG-01: pasted spaces and mixed case do not hide Mysuru results', () => {
  const db = openDatabase();
  const rows = db.prepare('SELECT * FROM providers ORDER BY id').all();
  db.close();

  assert.deepEqual(
    filterProviders(rows, '  MySuRu  ', '').map((p) => p.name),
    ['Volt Works', 'Chill Point', 'Fresh Floor']
  );
  assert.equal(filterProviders(rows, '   ', '').length, 10);
});

test('saved ID storage persists only unique positive integers and handles bad or blocked storage', () => {
  const malformed = createMemoryStorage({ 'getmyserv.savedProviderIds': '{not-json' });
  assert.deepEqual(readSavedIds(malformed), []);

  const wrongShape = createMemoryStorage({ 'getmyserv.savedProviderIds': '{"id":1}' });
  assert.deepEqual(readSavedIds(wrongShape), []);

  const noisy = createMemoryStorage({
    'getmyserv.savedProviderIds': JSON.stringify([1, '2', 3.5, -4, 0, null, 1, 7])
  });
  assert.deepEqual(readSavedIds(noisy), [1, 7]);

  const good = createMemoryStorage();
  assert.equal(writeSavedIds([3, 3, 'x', 2.2, 8], good), true);
  assert.deepEqual(readSavedIds(good), [3, 8]);

  const blocked = createBlockedStorage();
  assert.deepEqual(readSavedIds(blocked), []);
  assert.equal(writeSavedIds([1, 2], blocked), false);
  assert.equal(hasSeenSplash(blocked), false);
  assert.equal(markSplashSeen(blocked), false);
});
