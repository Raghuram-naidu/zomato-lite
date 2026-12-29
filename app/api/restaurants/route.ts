import { neon } from '@neondatabase/serverless';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const sql = neon(process.env.DATABASE_URL!);

export async function GET() {
  const restaurants = await sql`
    SELECT r.id, r.name, r.cuisine, r.area, r.image_path AS "imagePath",
           ROUND(AVG(v.rating)::numeric, 1)::float AS "averageRating",
           COUNT(DISTINCT v.id)::int AS "totalReviews",
           COALESCE((SELECT json_agg(json_build_object('id', m.id, 'name', m.name, 'category', m.category,
             'subcategory', m.subcategory, 'price', m.price, 'isVeg', m.is_veg, 'imagePath', m.image_path) ORDER BY m.id)
             FROM menu_items AS m WHERE m.restaurant_id = r.id), '[]'::json) AS "menuItems"
    FROM restaurants AS r
    LEFT JOIN reviews AS v ON v.restaurant_id = r.id
    GROUP BY r.id
    ORDER BY r.id
  `;
  return Response.json(restaurants);
}
