import { readFile } from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is missing. Add it to .env.local.');
const sql = neon(connectionString);
const source = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8');
for (const statement of source.split(';').map((item) => item.trim()).filter(Boolean)) await sql.query(statement);
await sql`UPDATE reviews SET reviewer_username = CASE MOD(id, 10)
  WHEN 0 THEN 'Aarav S.' WHEN 1 THEN 'Meera K.' WHEN 2 THEN 'Kabir M.' WHEN 3 THEN 'Riya P.'
  WHEN 4 THEN 'Dev A.' WHEN 5 THEN 'Ananya R.' WHEN 6 THEN 'Ishaan D.' WHEN 7 THEN 'Simran J.'
  WHEN 8 THEN 'Arjun B.' ELSE 'Tara N.' END
  WHERE reviewer_username IS NULL`;
console.log('Database schema is up to date.');
