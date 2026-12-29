import { readFile } from 'node:fs/promises';
import { neon } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is missing. Add it to .env.local.');

const sql = neon(connectionString);
for (const file of ['db/schema.sql', 'db/seed.sql']) {
  const source = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  const statements = source.split(';').map((statement) => statement.trim()).filter(Boolean);
  for (const statement of statements) await sql.query(statement);
}
await import('./seed-catalog.mjs');

const restaurants = await sql`SELECT id, name, cuisine, area, image_path AS "imagePath" FROM restaurants ORDER BY id`;
const reviews = await sql`SELECT id, restaurant_id, rating, comment, created_at FROM reviews ORDER BY id`;
const items = await sql`SELECT id, restaurant_id, name, price, is_veg FROM menu_items ORDER BY restaurant_id, id`;
console.log(`Seeded ${restaurants.length} restaurants, ${items.length} menu items, and ${reviews.length} reviews.`);

