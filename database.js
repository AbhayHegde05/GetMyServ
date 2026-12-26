import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

export function openDatabase() {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('./sql/sample.sql', import.meta.url), 'utf8'));
  return db;
}
