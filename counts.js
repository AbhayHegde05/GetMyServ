import { readFileSync } from 'node:fs';
import { openDatabase } from './database.js';

const db = openDatabase();
const sql = readFileSync(new URL('./sql/providers-by-city.sql', import.meta.url), 'utf8');
console.table(db.prepare(sql).all());
db.close();
