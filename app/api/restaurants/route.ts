import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  const restaurants = await sql`
    SELECT r.id, r.name, r.cuisine, r.area, r.image_path AS "imagePath",
           ROUND(AVG(v.rating)::numeric, 1)::float AS "averageRating",
           COUNT(v.id)::int AS "totalReviews"
    FROM restaurants AS r
    LEFT JOIN reviews AS v ON v.restaurant_id = r.id
    GROUP BY r.id
    ORDER BY r.id
  `;
  return Response.json(restaurants);
}
