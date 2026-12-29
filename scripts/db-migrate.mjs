import { readFile } from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is missing. Add it to .env.local.');
const sql = neon(connectionString);
const source = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
for (const statement of source.split(';').map((item) => item.trim()).filter(Boolean)) await sql.query(statement);
console.log('Database schema is up to date.');
